import { useState } from 'react';

export const useMapViewState = (initialViewState = { latitude: 40.6941, longitude: -74.0242, zoom: 15 }) => {
    const [viewState, setViewState] = useState(initialViewState);
    const onMove = (e: any) => setViewState(e.viewState);
    return { viewState, setViewState, onMove };
};