export const isGifUrl = (url: string): boolean => {
    try {
        return new URL(url).pathname.toLowerCase().endsWith('.gif');
    } catch {
        return url.split(/[?#]/, 1)[0].toLowerCase().endsWith('.gif');
    }
};
