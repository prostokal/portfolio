import { useEffect, useState } from 'react';

export function usePreloadImage(src) {

    const [isLoaded, setIsLoaded] = useState(false);
    useEffect(() => {
        const img = new Image();
        const handleLoad = () => {
            setIsLoaded(true);
        };
        const handleError = () => {
            setIsLoaded(true);
        };
        img.addEventListener('load', handleLoad);
        img.addEventListener('error', handleError);
        img.src = src;
        // On a slow connection the page opens without the picture; it fades in when it arrives.
        const timer = setTimeout(handleLoad, 1000);
        if (img.complete) {
            handleLoad();
        }
        return () => {
            clearTimeout(timer);
            img.removeEventListener('load', handleLoad);
            img.removeEventListener('error', handleError);

        };

    }, [src]);

    return [isLoaded];

}