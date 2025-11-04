import { useState, useEffect } from 'react';
import { ToolMode } from '../types';

export const useDrawColor = (mode: ToolMode) => {
    const [drawColor, setDrawColor] = useState('#3b82f6');
    useEffect(() => {
        if (mode === 'draw') {
            const colors = ['#3b82f6', '#10B981', '#F59E0B', '#EF4444'];
            setDrawColor(colors[Math.floor(Math.random() * colors.length)]);
        }
    }, [mode]);
    return drawColor;
};