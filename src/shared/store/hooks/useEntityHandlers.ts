import { useState, useEffect, useRef, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store"; // Adjust import based on your store setup
import { EntityType, FieldEntity, GreenhouseEntity } from "@shared/types/Entity";
import { ENTITY_COLORS } from "@shared/store/data/Entity";
import { addEntity, updateEntity } from "../data/EntitySlice"; // Adjust import path
import { resetCoordinatePoints } from "@shared/components/Home/mapSlice";

interface EntityHandlersProps {
    mapRef: React.RefObject<any>;
    mapsRef: React.RefObject<any>;
    isRulerActive: boolean;
    onEntityClick?: (id: number) => void;
}

export const useEntityHandlers = ({
    mapRef,
    mapsRef,
    isRulerActive,
    onEntityClick
}: EntityHandlersProps) => {
    const dispatch = useDispatch();
    const entities = useSelector((state: RootState) => state.entity.entities); // Access Redux state
    const [currentArea, setCurrentArea] = useState<number | null>(null);
    const [currentPerimeter, setCurrentPerimeter] = useState<number | null>(null);
    const polygonsRef = useRef<any[]>([]);
    console.log(entities)
    const getNextColor = useCallback(() => {
        return ENTITY_COLORS[entities.length % ENTITY_COLORS.length];
    }, [entities.length]);

    useEffect(() => {
        if (!mapsRef.current || !mapRef.current) return;

        // Clear existing polygons
        polygonsRef.current.forEach(polygon => {
            if (polygon.clickListener) {
                mapsRef.current.event.removeListener(polygon.clickListener);
            }
            polygon.setMap(null);
        });

        // Create new polygons
        polygonsRef.current = entities.map(entity => {
            const path = entity.points.map(p => new mapsRef.current.LatLng(p.lat, p.lng));
            const polygon = new mapsRef.current.Polygon({
                paths: path,
                strokeColor: entity.color,
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: entity.color,
                fillOpacity: 0.35,
                clickable: !isRulerActive,
                map: mapRef.current,
            });

            if (onEntityClick) {
                const listener = polygon.addListener('click', () => onEntityClick(entity.id));
                polygon.clickListener = listener;
            }

            return polygon;
        });
    }, [mapsRef.current, mapRef.current, entities, isRulerActive, onEntityClick]);

    const isPointInAnyEntity = useCallback((latLng: any) => {
        return polygonsRef.current.some(polygon =>
            mapsRef.current?.geometry?.poly?.containsLocation(latLng, polygon)
        );
    }, [mapsRef.current]);
    const updateEntityHandler = useCallback((id: number, updates: Partial<EntityType>) => {
        const entityToUpdate = entities.find(entity => entity.id === id);
        if (!entityToUpdate) return;

        let updatedEntity: EntityType;

        if (entityToUpdate.type === 'field') {
            const { culture, variety, temperature, ...commonUpdates } = updates;
            updatedEntity = {
                ...entityToUpdate,
                ...commonUpdates,
                ...(culture !== undefined && { culture }),
                ...(variety !== undefined && { variety }),
                ...(temperature !== undefined && { temperature }),
            } as FieldEntity;
        } else {
            const { temperature, ...commonUpdates } = updates;
            updatedEntity = {
                ...entityToUpdate,
                ...commonUpdates,
                ...(temperature !== undefined && { temperature }),
            } as GreenhouseEntity;
        }

        dispatch(updateEntity(updatedEntity));
    }, [dispatch, entities]);

    useEffect(() => {
        return () => {
            polygonsRef.current.forEach(polygon => polygon.setMap(null));
        };
    }, []);

    return {
        currentArea,
        currentPerimeter,
        updateEntity: updateEntityHandler, // Rename to avoid shadowing
        setCurrentArea,
        setCurrentPerimeter,
        isPointInAnyEntity,
        getNextColor
    };
};