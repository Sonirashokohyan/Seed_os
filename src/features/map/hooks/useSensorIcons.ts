// hooks/useSensorIcons.ts
import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { svgToPng } from '../utils/svgToPng';
import { DEFAULT_SENSOR_COLOR, SENSOR_SVG } from '../constants/mapLayers';
import { MapRef } from 'react-map-gl';
import { RootState } from '@shared/store/store';

export const useSensorIcons = (mapRef: React.RefObject<MapRef>, isMapReady: boolean) => {
    const entities = useSelector((s: RootState) => s.entity.entities);
    const styleRef = useRef<string>('');
    const loadedIcons = useRef<Set<string>>(new Set());

    useEffect(() => {
        if (!isMapReady || !mapRef.current) return;
        const map = mapRef.current.getMap();

        const currentStyle = map.getStyle().name || 'default';
        if (styleRef.current === currentStyle) return;

        const loadIcons = async () => {
            // Cleanup previous style icons
            loadedIcons.current.forEach(iconId => {
                if (map.hasImage(iconId)) map.removeImage(iconId);
            });
            loadedIcons.current.clear();

            // Load new icons
            const colors = new Set(
                entities.flatMap(e =>
                    (e.sensors || []).map(s => s.color?.trim() || DEFAULT_SENSOR_COLOR)
                )
            );

            for (const color of colors) {
                const finalColor = /^#[0-9A-F]{6}$/i.test(color) ? color : DEFAULT_SENSOR_COLOR;
                const iconId = `sensor-${currentStyle}-${finalColor.replace('#', '')}`;

                try {
                    const png = await svgToPng(SENSOR_SVG, finalColor);
                    await new Promise<void>((resolve, reject) => {
                        map.loadImage(png, (err, image) => {
                            if (err || !image) return reject(err);
                            map.addImage(iconId, image);
                            loadedIcons.current.add(iconId);
                            resolve();
                        });
                    });
                } catch (error) {
                    console.error('Failed to load icon:', error);
                }
            }

            styleRef.current = currentStyle;
            map.triggerRepaint();
        };

        // Initial load
        loadIcons();

        // Handle subsequent style changes
        const handleStyleChange = () => {
            if (map.getStyle().name !== styleRef.current) {
                loadIcons();
            }
        };

        map.on('styledata', handleStyleChange);
        return () => map.off('styledata', handleStyleChange);
    }, [isMapReady, entities, mapRef]);

    return { loadedIcons: loadedIcons.current, currentStyle: styleRef.current };
};