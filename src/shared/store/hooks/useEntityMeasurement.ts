import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { openModal, closeModal } from '@shared/components/Modals/modalSlice';
import { toggleRuler } from "@shared/components/Home/rulerSlice";
import { setStatus } from "@shared/components/Home/statusSlice";
import { addCoordinatePoint, resetCoordinatePoints } from "@shared/components/Home/mapSlice"; // Adjust action import

interface EntityMeasurementProps {
    RefProps: {
        mapRef: React.RefObject<any>,
        mapsRef: React.RefObject<any>
    }
    setCurrentArea: React.Dispatch<React.SetStateAction<number | null>>;
    setCurrentPerimeter: React.Dispatch<React.SetStateAction<number | null>>;
    isPointInAnyEntity: (latLng: any) => boolean;
    getNextColor: () => string;
}

export const useEntityMeasurement = ({
    RefProps: { mapRef, mapsRef },
    setCurrentArea,
    setCurrentPerimeter,
    isPointInAnyEntity,
    getNextColor,
}: EntityMeasurementProps) => {
    const dispatch = useDispatch();
    const { isRulerActive } = useSelector((state: RootState) => state.ruler);
    const { coordinatePoints } = useSelector((state: RootState) => state.coordinates); // Assuming state.coordinates
    const selectedButton = useSelector((state: RootState) => state.ui.selectedButton);
    const [hoverPosition, setHoverPosition] = useState<{ lat: number; lng: number } | null>(null);
    const polylinesRef = useRef<any[]>([]);

    // Render polylines using coordinatePoints
    useEffect(() => {
        if (!mapsRef?.current || !mapRef?.current || !isRulerActive) return;

        polylinesRef.current.forEach(polyline => polyline.setMap(null));
        polylinesRef.current = [];

        const previewColor = getNextColor();

        for (let i = 0; i < coordinatePoints.length - 1; i++) {
            const solidPolyline = new mapsRef.current.Polyline({
                path: [
                    new mapsRef.current.LatLng(coordinatePoints[i].lat, coordinatePoints[i].lng),
                    new mapsRef.current.LatLng(coordinatePoints[i + 1].lat, coordinatePoints[i + 1].lng)
                ],
                strokeColor: previewColor,
                strokeOpacity: 0.8,
                strokeWeight: 2,
                map: mapRef.current
            });
            polylinesRef.current.push(solidPolyline);
        }

        if (hoverPosition && coordinatePoints.length > 0) {
            const dashedPolyline = new mapsRef.current.Polyline({
                path: [
                    new mapsRef.current.LatLng(
                        coordinatePoints[coordinatePoints.length - 1].lat,
                        coordinatePoints[coordinatePoints.length - 1].lng
                    ),
                    new mapsRef.current.LatLng(hoverPosition.lat, hoverPosition.lng)
                ],
                strokeColor: previewColor,
                strokeOpacity: 0,
                strokeWeight: 0,
                icons: [{
                    icon: {
                        path: 'M 0,-1 0,1',
                        strokeOpacity: 1,
                        scale: 4,
                        strokeColor: previewColor,
                        strokeWeight: 2
                    },
                    offset: '0',
                    repeat: '20px'
                }],
                map: mapRef.current
            });
            polylinesRef.current.push(dashedPolyline);

            if (coordinatePoints.length === 3) {
                const closingPolyline = new mapsRef.current.Polyline({
                    path: [
                        new mapsRef.current.LatLng(hoverPosition.lat, hoverPosition.lng),
                        new mapsRef.current.LatLng(coordinatePoints[0].lat, coordinatePoints[0].lng)
                    ],
                    strokeColor: previewColor,
                    strokeOpacity: 0,
                    strokeWeight: 0,
                    icons: [{
                        icon: {
                            path: 'M 0,-1 0,1',
                            strokeOpacity: 1,
                            scale: 4,
                            strokeColor: previewColor,
                            strokeWeight: 2
                        },
                        offset: '0',
                        repeat: '20px'
                    }],
                    map: mapRef.current
                });
                polylinesRef.current.push(closingPolyline);
            }
        }
    }, [coordinatePoints, hoverPosition, isRulerActive, getNextColor, mapRef, mapsRef]);

    // Create entity when coordinatePoints reaches 4
    useEffect(() => {
        if (coordinatePoints.length === 4 && selectedButton && mapsRef.current) {
            const entityType = selectedButton as 'field' | 'greenhouse';
            // createEntity(coordinatePoints, entityType);

            const closedPath = [...coordinatePoints, coordinatePoints[0]];
            const path = closedPath.map(p => new mapsRef.current.LatLng(p.lat, p.lng));
            const area = mapsRef.current.geometry.spherical.computeArea(path);
            const perimeter = mapsRef.current.geometry.spherical.computeLength(path);
            const color = getNextColor();

            dispatch(openModal({
                type: 'entityForm',
                props: {
                    onClose: () => dispatch(closeModal()),
                    type: entityType,
                    initialColor: color,
                    area,
                    perimeter,
                    points: coordinatePoints
                }
            }));
            dispatch(resetCoordinatePoints());
            polylinesRef.current.forEach(poly => poly.setMap(null));
            polylinesRef.current = [];
        }
    }, [coordinatePoints, selectedButton, dispatch, getNextColor, mapsRef]);

    const handleMouseMove = useCallback((event: any) => {
        if (!isRulerActive || !mapRef.current || !mapsRef.current) return;

        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        dispatch(setStatus({
            title: 'Coordinate',
            message: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        }));

        coordinatePoints.length > 0 && coordinatePoints.length < 4
            ? setHoverPosition({ lat, lng })
            : setHoverPosition(null);
    }, [isRulerActive, coordinatePoints.length, dispatch, mapRef, mapsRef]);

    useEffect(() => {
        window.mouseMoveHandler = handleMouseMove;
        return () => {
            window.mouseMoveHandler = null;
        };
    }, [handleMouseMove]);

    const toggleMeasurement = () => {
        if (isRulerActive) {
            dispatch(resetCoordinatePoints());
            setCurrentArea(null);
            setCurrentPerimeter(null);
            polylinesRef.current.forEach(poly => poly.setMap(null));
            polylinesRef.current = [];
        }
        dispatch(toggleRuler());
        dispatch(setStatus({
            title: 'Ruler Mode',
            message: isRulerActive ? 'Deactivate' : 'Active'
        }));
    };

    const handleMapClick = (event: any) => {
        if (!isRulerActive || coordinatePoints.length >= 4 || !mapRef.current || !mapsRef.current) return;

        const clickedLatLng = new mapsRef.current.LatLng(event.lat, event.lng);
        if (isPointInAnyEntity(clickedLatLng)) {
            dispatch(setStatus({
                title: 'Invalid Click',
                message: 'Cannot create overlapping agricultural entities'
            }));
            return;
        }

        dispatch(addCoordinatePoint({ lat: event.lat, lng: event.lng }));
    };

    return {
        handleMouseMove,
        handleMapClick,
        toggleMeasurement,
    };
};