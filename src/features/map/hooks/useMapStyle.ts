import { useState } from 'react';

export const useMapStyle = (initialStyle = 'streets') => {
    const [style, setStyle] = useState(initialStyle);
    const toggleStyle = () => setStyle((s) => (s === 'streets' ? 'satellite' : 'streets'));
    return { style, toggleStyle };
};