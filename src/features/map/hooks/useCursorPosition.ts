import { useState, useCallback } from 'react';
import { ToolMode } from '../types';

export const useCursorPosition = (mode: ToolMode) => {
    const [cursorPos, setCursorPos] = useState<[number, number] | null>(null);
    const onMouseMove = useCallback((e: any) => {
        if (mode === 'draw') setCursorPos([e.lngLat.lng, e.lngLat.lat]);
        else setCursorPos(null);
    }, [mode]);
    return { cursorPos, onMouseMove };
};