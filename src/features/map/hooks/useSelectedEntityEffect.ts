import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setMapCenter } from '../mapSlice';
import { polygon, bbox } from '@turf/turf';
import { RootState } from '@shared/store/store';
import { MapRef } from 'react-map-gl';

export const useSelectedEntityEffect = (mapRef: React.RefObject<MapRef>) => {
    const selectedEntity = useSelector((s: RootState) => s.entity.selectedEntity);
    const dispatch = useDispatch();

    useEffect(() => {
        if (!selectedEntity || !mapRef.current) return;
        const poly = polygon([[...selectedEntity.coordinates, selectedEntity.coordinates[0]]]);
        const [minX, minY, maxX, maxY] = bbox(poly);
        const cLat = (minY + maxY) / 2;
        const cLng = (minX + maxX) / 2;
        const maxDimension = Math.max(maxX - minX, maxY - minY);
        let targetZoom =
            maxDimension < 0.0001 ? 18 : maxDimension < 0.01 ? 15 : maxDimension < 0.1 ? 12 : 10;
        targetZoom = Math.min(Math.max(targetZoom, 8), 25) + 2;

        dispatch(setMapCenter({ lat: cLat, lng: cLng }));
        mapRef.current.flyTo({ center: [cLng, cLat], zoom: targetZoom, duration: 1000, essential: true });
    }, [selectedEntity, mapRef, dispatch]);
};