import { useState, useCallback } from 'react';

export const useMapReady = () => {
    const [isMapReady, setIsMapReady] = useState(false);
    const onLoad = useCallback(() => {
        setIsMapReady(true);
    }, []);

    return { isMapReady, onLoad };
};