export const svgToPng = (svgString: string, color: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        try {
            const coloredSvg = svgString.replace(/#000000/g, color);
            const img = new Image();
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            canvas.width = 75;
            canvas.height = 160;

            img.onload = () => {
                if (ctx) {
                    // Scale the full image to 75x160
                    ctx.drawImage(img, 0, 0, img.width, img.height, 0, 0, 75, 160);
                    resolve(canvas.toDataURL('image/png'));
                } else {
                    reject(new Error('Failed to get canvas context'));
                }
            };

            img.onerror = () => reject(new Error(`Failed to load SVG for color ${color}`));
            const blob = new Blob([coloredSvg], { type: 'image/svg+xml' });
            img.src = URL.createObjectURL(blob);
        } catch (error) {
            reject(error);
        }
    });
};