import { useCallback, useEffect, useRef, useState } from "react";
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import { ExternalLink, LocateFixed, MapPin, Navigation } from "lucide-react";
import { CONTACT, type LandmarkItem } from "../data/projectData";

const GOOGLE_MAPS_API_KEY = import.meta.env
  .VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  name: string;
  address: string;
  location: LatLngLiteral;
}

interface LocationGoogleMapProps {
  activeLandmark: LandmarkItem;
}

function isQuotaError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const record = err as Record<string, unknown>;
  const msg = String(record.message ?? err).toUpperCase();
  const status = String(record.status ?? record.code ?? "").toUpperCase();
  return (
    status === "RESOURCE_EXHAUSTED" ||
    status === "OVER_QUERY_LIMIT" ||
    status === "429" ||
    msg.includes("RESOURCE_EXHAUSTED") ||
    msg.includes("OVER_QUERY_LIMIT") ||
    msg.includes("QUOTA")
  );
}

function InnerGoogleMap({ activeLandmark }: LocationGoogleMapProps) {
  const status = useApiLoadingStatus();
  const map = useMap();
  const placesLib = useMapsLibrary("places");

  const [sitePlace, setSitePlace] = useState<ResolvedPlace | null>(null);
  const [resolvedLandmarks, setResolvedLandmarks] = useState<
    Record<string, ResolvedPlace>
  >({});
  const [siteLookupDone, setSiteLookupDone] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [openInfoId, setOpenInfoId] = useState<string | null>("site");

  const [siteMarkerRef, siteMarker] = useAdvancedMarkerRef();
  const [landmarkMarkerRef, landmarkMarker] = useAdvancedMarkerRef();

  const inFlightRef = useRef<Record<string, boolean>>({});

  // Resolve Vinayak Sadanika site position via live Places API (New)
  useEffect(() => {
    if (!placesLib || siteLookupDone) return;
    let cancelled = false;

    const resolveSite = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: "Aranyeshwar Mandir, Sahakar Nagar, Pune, Maharashtra 411009",
          fields: ["displayName", "formattedAddress", "location"],
          maxResultCount: 1,
        });

        if (cancelled) return;
        const first = places?.[0];
        if (first?.location) {
          const coords: LatLngLiteral = {
            lat: first.location.lat(),
            lng: first.location.lng(),
          };
          const resolved: ResolvedPlace = {
            name: "Vinayak Sadanika · Opposite Aranyeshwar Mandir",
            address:
              first.formattedAddress ??
              "Sahakar Nagar, Pune, Maharashtra 411009",
            location: coords,
          };
          setSitePlace(resolved);
          setResolvedLandmarks((prev) => ({
            ...prev,
            aranyeshwar: {
              name: "Aranyeshwar Mandir",
              address: resolved.address,
              location: coords,
            },
          }));
        } else {
          setLookupError("Unable to resolve site location on Google Maps.");
        }
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
        }
        setLookupError("Unable to load Google Maps place details right now.");
      } finally {
        if (!cancelled) {
          setSiteLookupDone(true);
        }
      }
    };

    void resolveSite();
    return () => {
      cancelled = true;
    };
  }, [placesLib, siteLookupDone]);

  // Resolve and pan to selected neighbouring landmark via Places API (New)
  useEffect(() => {
    if (!placesLib || !sitePlace) return;

    const cached = resolvedLandmarks[activeLandmark.id];
    if (cached) {
      map?.panTo(cached.location);
      setOpenInfoId(
        activeLandmark.id === "aranyeshwar" ? "site" : activeLandmark.id
      );
      return;
    }

    if (inFlightRef.current[activeLandmark.id]) return;
    inFlightRef.current[activeLandmark.id] = true;
    let cancelled = false;

    const resolveLandmark = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: activeLandmark.searchQuery,
          fields: ["displayName", "formattedAddress", "location"],
          maxResultCount: 1,
        });

        if (cancelled) return;
        const first = places?.[0];
        if (first?.location) {
          const coords: LatLngLiteral = {
            lat: first.location.lat(),
            lng: first.location.lng(),
          };
          const resolved: ResolvedPlace = {
            name: first.displayName ?? activeLandmark.name,
            address: first.formattedAddress ?? activeLandmark.category,
            location: coords,
          };
          setResolvedLandmarks((prev) => ({
            ...prev,
            [activeLandmark.id]: resolved,
          }));
          map?.panTo(coords);
          map?.setZoom(15);
          setOpenInfoId(activeLandmark.id);
        }
      } catch (err) {
        if (!cancelled && isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
        }
      } finally {
        delete inFlightRef.current[activeLandmark.id];
      }
    };

    void resolveLandmark();
    return () => {
      cancelled = true;
    };
  }, [activeLandmark, map, placesLib, resolvedLandmarks, sitePlace]);

  const handleRecenterSite = useCallback(() => {
    if (!map || !sitePlace) return;
    map.panTo(sitePlace.location);
    map.setZoom(16);
    setOpenInfoId("site");
  }, [map, sitePlace]);

  const activeResolved =
    activeLandmark.id !== "aranyeshwar"
      ? resolvedLandmarks[activeLandmark.id]
      : null;

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE ||
    (siteLookupDone && !sitePlace)
  ) {
    return (
      <div className="h-[420px] sm:h-[500px] w-full bg-obsidian text-white p-8 flex flex-col items-center justify-center text-center border border-hairline">
        <MapPin className="h-8 w-8 text-orange-bright mb-4" aria-hidden="true" />
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-orange-bright font-bold mb-2">
          Sahakar Nagar · Pune 411009
        </p>
        <p className="font-display text-2xl font-semibold text-white mb-2">
          Vinayak Sadanika
        </p>
        <p className="text-sm text-white/70 max-w-md mb-6">
          {lookupError ??
            "Interactive Google Maps could not load right now. View the exact verified site pin directly on Google Maps."}
        </p>
        <a
          href={CONTACT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center gap-2 bg-orange-primary px-6 py-2.5 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-orange-deep transition-colors"
        >
          Open Google Maps Pin
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (!sitePlace) {
    return (
      <div className="h-[420px] sm:h-[500px] w-full bg-travertine border border-hairline flex flex-col items-center justify-center p-6 text-center">
        <div className="h-8 w-8 border-2 border-orange-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-orange-primary font-bold">
          Loading Google Maps · Sahakar Nagar
        </p>
      </div>
    );
  }

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${sitePlace.location.lat},${sitePlace.location.lng}`;

  return (
    <div className="relative h-[420px] sm:h-[500px] w-full border border-hairline bg-travertine overflow-hidden">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
        defaultCenter={sitePlace.location}
        defaultZoom={16}
        gestureHandling="cooperative"
        mapTypeControl={true}
        streetViewControl={true}
        fullscreenControl={true}
        className="w-full h-full"
      >
        {/* Primary Project Site Marker */}
        <AdvancedMarker
          ref={siteMarkerRef}
          position={sitePlace.location}
          title="Vinayak Sadanika — Opposite Aranyeshwar Mandir"
          onClick={() => setOpenInfoId("site")}
        >
          <Pin
            background="#ea580c"
            borderColor="#ffffff"
            glyphColor="#ffffff"
            scale={1.2}
          />
        </AdvancedMarker>

        {openInfoId === "site" && siteMarker && (
          <InfoWindow
            anchor={siteMarker}
            maxWidth={270}
            onCloseClick={() => setOpenInfoId(null)}
          >
            <div className="p-1 text-ink">
              <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-orange-primary font-bold">
                Project Site · CTS No. 2012
              </p>
              <p className="font-display text-lg font-semibold text-ink leading-tight mt-0.5">
                Vinayak Sadanika
              </p>
              <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                {CONTACT.address}
              </p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] uppercase font-bold text-orange-primary hover:underline"
              >
                <Navigation className="h-3 w-3" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </InfoWindow>
        )}

        {/* Selected Nearby Landmark Marker */}
        {activeResolved && (
          <AdvancedMarker
            ref={landmarkMarkerRef}
            position={activeResolved.location}
            title={activeResolved.name}
            onClick={() => setOpenInfoId(activeLandmark.id)}
          >
            <Pin
              background="#111111"
              borderColor="#ea580c"
              glyphColor="#ff6b1a"
              scale={1.05}
            />
          </AdvancedMarker>
        )}

        {activeResolved &&
          openInfoId === activeLandmark.id &&
          landmarkMarker && (
            <InfoWindow
              anchor={landmarkMarker}
              maxWidth={260}
              onCloseClick={() => setOpenInfoId(null)}
            >
              <div className="p-1 text-ink">
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-orange-primary font-bold">
                  {activeLandmark.category} · {activeLandmark.distance}
                </p>
                <p className="font-display text-base font-semibold text-ink leading-tight mt-0.5">
                  {activeResolved.name}
                </p>
                <p className="text-xs text-ink-secondary mt-1">
                  {activeResolved.address}
                </p>
              </div>
            </InfoWindow>
          )}
      </GoogleMap>

      {/* Bottom Floating Recenter Control */}
      <button
        type="button"
        onClick={handleRecenterSite}
        className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 bg-obsidian/90 backdrop-blur-sm border border-white/20 px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] uppercase font-bold text-white hover:bg-orange-primary hover:border-orange-primary transition-colors shadow-md cursor-pointer"
      >
        <LocateFixed className="h-3.5 w-3.5 text-orange-bright" aria-hidden="true" />
        Center on Site
      </button>
    </div>
  );
}

export function LocationGoogleMap({ activeLandmark }: LocationGoogleMapProps) {
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="h-[420px] sm:h-[500px] w-full bg-obsidian text-white p-8 flex flex-col items-center justify-center text-center border border-hairline">
        <MapPin className="h-8 w-8 text-orange-bright mb-4" aria-hidden="true" />
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-orange-bright font-bold mb-2">
          Sahakar Nagar · Pune 411009
        </p>
        <p className="font-display text-2xl font-semibold text-white mb-2">
          Vinayak Sadanika
        </p>
        <p className="text-sm text-white/70 max-w-md mb-6">
          Google Maps API key (`VITE_GOOGLE_MAPS_API_KEY`) is required to display
          the interactive map. Use the direct Google Maps link below to view
          live directions.
        </p>
        <a
          href={CONTACT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center gap-2 bg-orange-primary px-6 py-2.5 text-xs uppercase tracking-[0.12em] font-bold text-white hover:bg-orange-deep transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      libraries={["places", "marker"]}
      language="en"
      region="IN"
    >
      <InnerGoogleMap activeLandmark={activeLandmark} />
    </APIProvider>
  );
}
