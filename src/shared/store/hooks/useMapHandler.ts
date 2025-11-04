// useMapHandlers.ts
import { useCallback, useEffect, useRef, useState } from "react";
import useLocalStorageState from "use-local-storage-state";
import { MapType } from "@shared/types/Map";
import { useDispatch, useSelector } from "react-redux";
import { setStatus } from "@shared/components/Home/statusSlice";
import { RootState } from "../store";
import { setMapCenter } from "@shared/components/Home/mapCenterSlice";

interface MapHandlerProps {
    initialCenter: { lat: number; lng: number };
}

export const useMapHandlers = ({ initialCenter }: MapHandlerProps) => {
    const mapRef = useRef<google.maps.Map | null>(null);
    const mapsRef = useRef<typeof google.maps | null>(null);
    const [isMapLoaded, setIsMapLoaded] = useState(false);
    const dispatch = useDispatch()
    // Persistent state using localStorage
    const [mapType, setMapType] = useLocalStorageState<MapType>("mapType", {
        defaultValue: "roadmap",
    });
    const [zoom, setZoom] = useLocalStorageState<number>("mapZoom", {
        defaultValue: 12,
    });

    const [geolocationError, setGeolocationError] = useLocalStorageState<string | null>(
        "geoError",
        { defaultValue: null }
    );
    // useMapHandlers.ts
    const center = useSelector((state: RootState) => state.mapCenter);
    const handleZoomIn = () => setZoom(prev => Math.min(prev + 1, 20));
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 1, 0));

    const handleApiLoaded = ({ map, maps }: { map: google.maps.Map; maps: typeof google.maps }) => {
        if (!map || !maps) return;
        mapRef.current = map;
        mapsRef.current = maps;
        setIsMapLoaded(true);
        map.addListener('mousemove', (event: any) => {
            // Forward the native Google Maps event
            if (window.mouseMoveHandler) {
                window.mouseMoveHandler(event);
            }
        });
    };


    useEffect(() => {
        handleGetLocation();
    }, []);

    const handleGetLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setGeolocationError("Geolocation is not supported by your browser");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                dispatch(setMapCenter({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                }));
                setZoom(14);
                setGeolocationError(null);
                dispatch(setStatus({
                    title: 'Map Loading...',
                    message: ''
                }));
            },
            (error) => {
                console.error("Geolocation error:", error);
                setGeolocationError("Location access denied - showing default location");
                dispatch(setStatus({
                    title: 'Map Loading...',
                    message: ''
                }));
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0,
            }
        );
    }, [dispatch]);

    const handleMapTypeChange = useCallback(() => {
        const types: MapType[] = ["roadmap", "satellite", "hybrid", "terrain"];
        const newType = types[(types.indexOf(mapType) + 1) % types.length];
        setMapType(newType);
        dispatch(setStatus({ title: "Map Type", message: newType }))
    }, [mapType]);

    return {
        mapRef,
        mapsRef,
        mapType,
        center,
        zoom,
        geolocationError,
        handleZoomIn,
        handleZoomOut,
        handleGetLocation,
        handleMapTypeChange,
        handleApiLoaded,
        setZoom,
        isMapLoaded,
    };
};