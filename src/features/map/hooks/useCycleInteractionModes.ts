import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setMode, setStatus, resetCoordinatePoints } from '../mapSlice';
import { ToolMode } from '../types';
import { RootState } from '@shared/store/store';

export const useCycleInteractionModes = () => {
    const dispatch = useDispatch();
    const mode = useSelector((s: RootState) => s.map.interaction.mode);
    const points = useSelector((s: RootState) => s.map.coordinates.points);

    return useCallback(() => {
        const modes: ToolMode[] = ['normal', 'draw', 'sensor'];
        const nextMode: ToolMode = modes[(modes.indexOf(mode) + 1) % modes.length];
        dispatch(setMode(nextMode));
        dispatch(setStatus({
            title: `${nextMode.charAt(0).toUpperCase() + nextMode.slice(1)} Mode`,
            message: nextMode === 'draw' ? `Active - ${points.length} points added` : 'Active',
        }));
        if (nextMode === 'normal') dispatch(resetCoordinatePoints());
    }, [mode, points.length, dispatch]);
};