import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { resetCoordinatePoints, setMode } from '../mapSlice';
import { area, polygon } from '@turf/turf';
import { openModal } from '@shared/components/Modals/modalSlice';
import { EntityCategory, Point } from '@features/entity';

export const useFinalizeDrawing = (points: Array<{ lat: number; lng: number }>, drawColor: string, selectedType: EntityCategory) => {
    const dispatch = useDispatch();

    return useCallback(() => {
        if (points.length < 3) {
            alert('Need at least 3 points!');
            return;
        }
        const coords = points.map((p) => [p.lng, p.lat]);
        const a = area(polygon([[...coords, coords[0]]]));
        dispatch(openModal({
            type: 'entityForm',
            props: { mode: 'create', entityType: selectedType, initialColor: drawColor, area: a, points },
        }));
        dispatch(resetCoordinatePoints());
        dispatch(setMode('normal'));
    }, [points, drawColor, selectedType, dispatch]);
};