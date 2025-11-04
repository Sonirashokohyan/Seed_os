import React, { useState, useEffect, useCallback, useRef } from 'react';
import Map, {
    Source,
    Layer,
    MapLayerMouseEvent,
    ViewStateChangeEvent,
    MapRef
} from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { polygon, area, booleanPointInPolygon } from '@turf/turf';
import bbox from '@turf/bbox';
import type { FeatureCollection, Polygon, Feature, Position, Point } from 'geojson';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@shared/store/store';
import {
    resetCoordinatePoints,
    addCoordinatePoint,
    setMapCenter,
    setStatus,
    setMode
} from '../mapSlice';
import { openModal } from '@shared/components/Modals/modalSlice';
import { selectEntity, selectSensor } from '@features/entity';
import MapControls from './MapControls';
import DrawToolbox from './DrawToolbox';
import { MapWrapper } from '../styles';
import { customCursors } from '@shared/utils/cursor';
import MapStatus from './MapStatus';
import { ENTITY_FILL, DRAFT_FILL, DRAFT_LINE, DRAFT_POINT, GUIDE_LINE, ENTITY_OUTLINE, SENSOR_SVG, DEFAULT_SENSOR_COLOR } from '../constants/mapLayers';
import { svgToPng } from "../utils/svgToPng";

interface MapboxComponentProps {
    apiKey: string;
}

export const MapboxComponent: React.FC<MapboxComponentProps> = ({ apiKey }) => {
    const dispatch = useDispatch();
    const mapRef = useRef<MapRef>(null);

    // Redux state
    const points = useSelector((s: RootState) => s.map.coordinates.points);
    const entities = useSelector((s: RootState) => s.entity.entities);
    const selectedEntity = useSelector((s: RootState) => s.entity.selectedEntity);
    const selectedType = useSelector((s: RootState) => s.entity.selectedEntityType);
    const mode = useSelector((s: RootState) => s.map.interaction.mode);
    const status = useSelector((s: RootState) => s.map.interaction.status);

    // Local state
    const [viewState, setViewState] = useState({ latitude: 40.6941, longitude: -74.0242, zoom: 15 });
    const [style, setStyle] = useState<'streets' | 'satellite'>('streets');
    const [cursorPos, setCursorPos] = useState<[number, number] | null>(null);
    const [drawColor, setDrawColor] = useState<string>('#3b82f6');
    const [isMapReady, setIsMapReady] = useState(false);
    const [loadedColors, setLoadedColors] = useState<Set<string>>(new Set());

    // Randomize color on draw mode enter
    useEffect(() => {
        if (mode === 'draw') {
            const colors = ['#3b82f6', '#10B981', '#F59E0B', '#EF4444'];
            setDrawColor(colors[Math.floor(Math.random() * colors.length)]);
        }
    }, [mode]);

    // Load sensor icons with dynamic colors when the map is fully loaded
    useEffect(() => {
        if (!mapRef.current) return;
        const map = mapRef.current.getMap();

        const loadSensorIcons = () => {
            const uniqueColors = new Set(
                entities.flatMap(e =>
                    (e.sensors || []).map(s => s.color?.trim() || DEFAULT_SENSOR_COLOR)
                )
            );
            uniqueColors.forEach(color => {
                if (loadedColors.has(color)) return;
                const finalColor = /^#[0-9A-F]{6}$/i.test(color) ? color : DEFAULT_SENSOR_COLOR;
                svgToPng(SENSOR_SVG, finalColor).then(pngDataUrl => {
                    map.loadImage(pngDataUrl, (err, image) => {
                        if (err) return console.error(err);
                        const imageId = `sensor-icon-${finalColor.slice(1)}`;
                        if (!map.hasImage(imageId)) {
                            map.addImage(imageId, image!);
                            setLoadedColors(prev => new Set(prev).add(finalColor));
                            console.log(`Re-loaded icon ${imageId}`);
                        }
                    });
                });
            });
        };

        if (isMapReady) loadSensorIcons();
        if (isMapReady) {
            dispatch(setStatus({
                title: 'Map',
                message: 'Initialized'
            }));
        }

        map.on('style.load', () => {
            loadSensorIcons();
        });

        return () => {
            map.off('style.load', loadSensorIcons);
        };
    }, [entities, isMapReady, loadedColors]);

    // GeoJSON for entities
    const entitiesGeoJSON: FeatureCollection<Polygon> = {
        type: 'FeatureCollection',
        features: entities.map(e => ({
            type: 'Feature',
            geometry: { type: 'Polygon', coordinates: [[...e.coordinates, e.coordinates[0]]] },
            properties: { id: e.id, color: e.color }
        }))
    };

    // GeoJSON for sensors with dynamic iconImage
    const sensorsGeoJSON: FeatureCollection<Point> = {
        type: 'FeatureCollection',
        features: entities.flatMap(e =>
            (e.sensors || []).map(sensor => {
                const color = sensor.color && sensor.color.trim() ? sensor.color : DEFAULT_SENSOR_COLOR;
                return {
                    type: 'Feature',
                    geometry: {
                        type: 'Point',
                        coordinates: [sensor.coordinates[0], sensor.coordinates[1]]
                    },
                    properties: {
                        id: sensor.id,
                        color: color,
                        iconImage: `sensor-icon-${color.replace('#', '')}`
                    }
                };
            })
        )
    };

    // Draft GeoJSON
    const draftFeatures: Feature[] = [];
    if (points.length > 0) {
        points.forEach(p => {
            draftFeatures.push({
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [p.lng, p.lat] },
                properties: { color: drawColor }
            } as Feature);
        });
        if (points.length >= 3) {
            const ring = [...points.map(p => [p.lng, p.lat] as Position), [points[0].lng, points[0].lat]];
            draftFeatures.push({
                type: 'Feature',
                geometry: { type: 'Polygon', coordinates: [ring] },
                properties: { color: drawColor }
            } as Feature);
        }
        if (points.length >= 2) {
            draftFeatures.push({
                type: 'Feature',
                geometry: { type: 'LineString', coordinates: points.map(p => [p.lng, p.lat]) },
                properties: { color: drawColor }
            } as Feature);
        }
        if (cursorPos) {
            draftFeatures.push({
                type: 'Feature',
                geometry: {
                    type: 'LineString',
                    coordinates: [[points[points.length - 1].lng, points[points.length - 1].lat], cursorPos]
                },
                properties: { color: drawColor }
            } as Feature);
        }
    }
    const draftGeoJSON: FeatureCollection = {
        type: 'FeatureCollection',
        features: draftFeatures
    };

    // Center and zoom on selected entity
    useEffect(() => {
        if (!selectedEntity || !mapRef.current) return;

        const poly = polygon([[...selectedEntity.coordinates, selectedEntity.coordinates[0]]]);
        const [minX, minY, maxX, maxY] = bbox(poly);
        const cLat = (minY + maxY) / 2;
        const cLng = (minX + maxX) / 2;

        const width = maxX - minX;
        const height = maxY - minY;
        const maxDimension = Math.max(width, height);

        let targetZoom: number;
        if (maxDimension < 0.0001) targetZoom = 18;
        else if (maxDimension < 0.01) targetZoom = 15;
        else if (maxDimension < 0.1) targetZoom = 12;
        else targetZoom = 10;

        targetZoom = Math.min(Math.max(targetZoom, 8), 25) + 2;
        dispatch(setMapCenter({ lat: cLat, lng: cLng }));
        mapRef.current.flyTo({
            center: [cLng, cLat],
            zoom: targetZoom,
            duration: 1000,
            essential: true
        });
        setViewState(v => ({ ...v, latitude: cLat, longitude: cLng, zoom: targetZoom }));
    }, [selectedEntity, dispatch]);

    // Mouse move handler with real-time coordinates in draw mode
    const onMouseMove = useCallback((e: any) => {
        if (mode === 'draw') {
            setCursorPos([e.lngLat.lng, e.lngLat.lat]);
            // Format coordinates to 6 decimal places
            const lat = e.lngLat.lat.toFixed(6);
            const lng = e.lngLat.lng.toFixed(6);
            dispatch(setStatus({
                title: 'Coordinates',
                message: `${lat}, ${lng}`
            }));
        } else {
            setCursorPos(null);
        }
    }, [mode, points.length, dispatch]);

    // Click handler with intersection check for draw mode
    const onClick = useCallback((evt: MapLayerMouseEvent) => {
        if (mode === 'draw') {
            const clickedPoint = [evt.lngLat.lng, evt.lngLat.lat] as [number, number];
            const isInsideEntity = entities.some(entity => {
                const entityPolygon = polygon([[...entity.coordinates, entity.coordinates[0]]]);
                return booleanPointInPolygon(clickedPoint, entityPolygon);
            });

            if (isInsideEntity) {
                dispatch(setStatus({
                    title: 'Draw Mode',
                    message: 'Cannot add point: Inside another entity\'s area'
                }));
            } else {
                dispatch(addCoordinatePoint({ lat: evt.lngLat.lat, lng: evt.lngLat.lng }));
            }
        } else if (mode === 'sensor') {
            if (selectedEntity) {
                const hits = evt.target.queryRenderedFeatures([evt.point.x, evt.point.y], { layers: ['entities-fill'] });
                if (hits.length && hits[0].properties?.id === selectedEntity.id) {
                    dispatch(setStatus({
                        title: 'Sensor Mode',
                        message: 'Placing sensor...'
                    }));
                    dispatch(openModal({
                        type: 'sensor',
                        props: {
                            coordinates: { lat: evt.lngLat.lat, lng: evt.lngLat.lng }
                        }
                    }));
                } else {
                    dispatch(setStatus({
                        title: 'Sensor Mode',
                        message: 'Click within the selected entity to place a sensor'
                    }));
                }
            }
        } else {
            const hits = evt.target.queryRenderedFeatures([evt.point.x, evt.point.y], { layers: ['entities-fill', 'sensors-symbol'] });
            if (hits.length) {
                const feature = hits[0];
                if (feature.layer.id === 'sensors-symbol') {
                    const sensorId = feature.properties?.id;
                    const sensor = entities.flatMap(e => e.sensors || []).find(s => s.id === sensorId);
                    if (sensor) {
                        dispatch(selectSensor(sensor));
                        dispatch(setStatus({
                            title: 'Normal Mode',
                            message: `Selected sensor: ${sensor.name || sensor.id}`
                        }));
                    }
                } else {
                    const id = feature.properties?.id as string;
                    const entity = entities.find(e => e.id === id);
                    if (entity) {
                        dispatch(selectEntity(entity));
                        dispatch(setStatus({
                            title: 'Normal Mode',
                            message: `Selected entity: ${entity.name || entity.id}`
                        }));
                    }
                }
            } else {
                dispatch(selectEntity(null));
                dispatch(selectSensor(null));
                dispatch(setStatus({
                    title: 'Normal Mode',
                    message: 'No selection'
                }));
            }
        }
    }, [mode, dispatch, entities, selectedEntity]);

    // Finalize drawing
    const finalizeDrawing = useCallback(() => {
        if (points.length < 3) {
            dispatch(setStatus({
                title: 'Draw Mode',
                message: 'Error: Need at least 3 points to create an entity'
            }));
            return;
        }
        dispatch(setStatus({
            title: 'Draw Mode',
            message: 'Finalizing drawing...'
        }));
        const coords = points.map(p => [p.lng, p.lat] as Position);
        const a = area(polygon([[...coords, coords[0]]]));

        dispatch(openModal({
            type: 'entityForm',
            props: {
                mode: 'create',
                entityType: selectedType,
                initialColor: drawColor,
                area: a,
                points: points.map(p => ({ lat: p.lat, lng: p.lng }))
            }
        }));
        dispatch(resetCoordinatePoints());
        dispatch(setMode('normal'));
    }, [points, dispatch, drawColor, selectedType]);

    // Cycle interaction modes
    const cycleInteractionModes = useCallback(() => {
        const modes = ['normal', 'draw', 'sensor'] as const;
        const nextMode = modes[(modes.indexOf(mode) + 1) % modes.length];
        dispatch(setMode(nextMode));
        dispatch(setStatus({
            title: `${nextMode.charAt(0).toUpperCase() + nextMode.slice(1)} Mode`,
            message: nextMode === 'draw' ? `Active - ${points.length} points added` : 'Active'
        }));
        if (nextMode === 'normal') dispatch(resetCoordinatePoints());
    }, [mode, dispatch, points.length]);

    const styleUrl = style === 'streets'
        ? 'mapbox://styles/mapbox/streets-v12'
        : 'mapbox://styles/mapbox/satellite-v9';

    return (
        <MapWrapper>
            <MapStatus status={status} />
            <MapControls
                onZoomIn={() => setViewState(v => ({ ...v, zoom: v.zoom + 1 }))}
                onZoomOut={() => setViewState(v => ({ ...v, zoom: v.zoom - 1 }))}
                onMapTypeChange={() => setStyle(s => s === 'streets' ? 'satellite' : 'streets')}
                onGetLocation={() => navigator.geolocation.getCurrentPosition(pos =>
                    setViewState(v => ({ ...v, latitude: pos.coords.latitude, longitude: pos.coords.longitude, zoom: 14 }))
                )}
                oncycleInteractionModes={cycleInteractionModes}
            />
            <Map
                ref={mapRef}
                {...viewState}
                mapboxAccessToken={apiKey}
                mapStyle={styleUrl}
                onClick={onClick}
                onMouseMove={onMouseMove}
                onMove={(e: ViewStateChangeEvent) => setViewState(e.viewState)}
                style={{ width: '100%', height: '100%' }}
                cursor={customCursors[mode]}
                onLoad={() => setIsMapReady(true)}
            >
                {/* Entities */}
                <Source id="entities" type="geojson" data={entitiesGeoJSON}>
                    <Layer {...ENTITY_FILL} />
                    <Layer {...ENTITY_OUTLINE} />
                    <Layer
                        id="entity-highlight"
                        type="fill"
                        paint={{
                            'fill-color': ['get', 'color'],
                            'fill-opacity': 0.5
                        }}
                        filter={selectedEntity ? ['==', ['get', 'id'], selectedEntity.id] : ['none']}
                    />
                    <Layer
                        id="entity-highlight-outline"
                        type="line"
                        paint={{
                            'line-color': ['get', 'color'],
                            'line-width': 2,
                            'line-opacity': 1
                        }}
                        filter={selectedEntity ? ['==', ['get', 'id'], selectedEntity.id] : ['none']}
                    />
                </Source>
                {isMapReady && (
                    <Source id="sensors" type="geojson" data={sensorsGeoJSON}>
                        <Layer
                            id="sensors-symbol"
                            type="symbol"
                            layout={{
                                'icon-image': ['get', 'iconImage'],
                                'icon-size': 0.3,
                                'icon-allow-overlap': true,
                                'icon-ignore-placement': true,
                                'icon-anchor': 'bottom',
                                'icon-pitch-alignment': 'viewport'
                            }}
                        />
                        <Layer
                            id="sensors-debug"
                            type="circle"
                            paint={{
                                'circle-radius': 5,
                                'circle-color': '#000000',
                                'circle-opacity': 0.5
                            }}
                        />
                    </Source>
                )}
                {mode === 'draw' && (
                    <Source id="draw" type="geojson" data={draftGeoJSON}>
                        <Layer {...DRAFT_FILL} />
                        <Layer {...DRAFT_LINE} />
                        <Layer {...GUIDE_LINE} />
                        <Layer {...DRAFT_POINT} />
                    </Source>
                )}
                {mode === 'draw' && (
                    <DrawToolbox
                        onFinalize={finalizeDrawing}
                        onClose={() => {
                            dispatch(resetCoordinatePoints());
                            dispatch(setMode('normal'));
                        }}
                    />
                )}
            </Map>
        </MapWrapper>
    );
};

export default MapboxComponent;