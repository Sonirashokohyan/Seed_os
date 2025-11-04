// global.d.ts
declare global {
    interface Window {
        mouseMoveHandler: ((event: any) => void) | null;
    }
}

export { };
