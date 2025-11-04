import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addCoordinatePoint } from '../mapSlice';
import { EntityType, selectEntity, selectSensor } from '@features/entity';
import { openModal } from '@shared/components/Modals/modalSlice';
import { ToolMode } from '../types';
import { MapLayerMouseEvent } from 'mapbox-gl';

export const useMapClickHandler = (mode: ToolMode, selectedEntity: EntityType | null, entities: EntityType[]) => {
    const dispatch = useDispatch();

    return useCallback((evt: MapLayerMouseEvent) => {
        if (mode === 'draw') {
            dispatch(addCoordinatePoint({ lat: evt.lngLat.lat, lng: evt.lngLat.lng }));
        } else if (mode === 'sensor' && selectedEntity) {
            const hits = evt.target.queryRenderedFeatures([evt.point.x, evt.point.y], { layers: ['entities-fill'] });
            if (hits.length && hits[0].properties?.id === selectedEntity.id) {
                dispatch(openModal({ type: 'sensor', props: { coordinates: { lat: evt.lngLat.lat, lng: evt.lngLat.lng } } }));
            }
        } else {
            const hits = evt.target.queryRenderedFeatures([evt.point.x, evt.point.y], { layers: ['entities-fill', 'sensors-symbol'] });
            if (hits.length) {
                const feature = hits[0];
                if (feature.layer.id === 'sensors-symbol') {
                    const sensorId = feature.properties?.id;
                    const sensor = entities.flatMap((e) => e.sensors || []).find((s) => s.id === sensorId);
                    if (sensor) dispatch(selectSensor(sensor));
                } else {
                    const id = feature.properties?.id;
                    dispatch(selectEntity(entities.find((e) => e.id === id) || null));
                }
            } else {
                dispatch(selectEntity(null));
                dispatch(selectSensor(null));
            }
        }
    }, [mode, selectedEntity, entities, dispatch]);
};