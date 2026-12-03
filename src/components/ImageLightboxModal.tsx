import { useEffect, useRef, useState, type PointerEvent, type WheelEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

interface ImageLightboxModalProps {
  src: string | null;
  title: string;
  caption: string;
  downloadName?: string;
  onClose: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export function ImageLightboxModal({
  src,
  title,
  caption,
  downloadName,
  onClose,
}: ImageLightboxModalProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(
    null
  );

  useEffect(() => {
    if (!src) return;
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [src]);

  useEffect(() => {
    if (!src) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
      }
      if (e.key === "-") {
        setZoom((z) => {
          const next = Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
      if (e.key === "0") {
        setZoom(1);
        setPan({ x: 0, y: 0 });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [src, onClose]);

  const handleZoomIn = () => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setZoom((z) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((z + delta).toFixed(2))));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleDoubleClick = () => {
    if (zoom > 1) {
      handleReset();
    } else {
      setZoom(2);
    }
  };

  const safeFileName =
    downloadName ||
    `${title.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")}.jpg`;

  return (
    <AnimatePresence>
      {src && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl bg-charcoal border border-white/15 overflow-hidden flex flex-col h-[88vh]"
          >
            {/* Header & Zoom / Download Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-obsidian/80">
              <div className="min-w-0">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white truncate">
                  {title}
                </h3>
                <p className="font-mono text-[11px] text-orange-bright mt-0.5 truncate">
                  {caption}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="inline-flex items-center border border-white/20 bg-obsidian overflow-hidden">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    className="inline-flex h-9 w-9 items-center justify-center text-white hover:text-orange-bright disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="px-2.5 font-mono text-xs text-orange-bright tabular-nums min-w-[54px] text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    className="inline-flex h-9 w-9 items-center justify-center text-white hover:text-orange-bright disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
                    aria-label="Reset zoom"
                    className="inline-flex h-9 w-9 items-center justify-center border-l border-white/15 text-white/80 hover:text-orange-bright disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>

                <a
                  href={src}
                  download={safeFileName}
                  className="inline-flex h-9 items-center gap-1.5 bg-orange-primary px-3.5 text-xs uppercase tracking-[0.08em] font-bold text-white hover:bg-orange-deep transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawing viewer"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white hover:bg-orange-primary hover:border-orange-primary transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Zoom & Pan Canvas */}
            <div
              onWheel={handleWheel}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onDoubleClick={handleDoubleClick}
              className={`relative flex-1 overflow-hidden bg-[#100e0c] flex items-center justify-center select-none touch-none ${
                zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
              }`}
            >
              <motion.img
                src={src}
                alt={title}
                referrerPolicy="no-referrer"
                draggable={false}
                animate={{
                  scale: zoom,
                  x: pan.x,
                  y: pan.y,
                }}
                transition={
                  isDragging
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 260, damping: 28 }
                }
                className="max-h-full max-w-full object-contain pointer-events-none"
              />

              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 bg-obsidian/85 border border-white/15 px-3 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-orange-bright whitespace-nowrap">
                {zoom > 1
                  ? "Drag to pan · Double-click to reset"
                  : "Double-click or scroll to zoom"}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
