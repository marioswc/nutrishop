import { useEffect, useState } from "react";


export function useSlowLoading (isLoading, delay = 3500) {
    const [isSlow, setIsSlow] = useState(false);

    useEffect(() => {
        if(!isLoading) return;

        const timer = setTimeout(() => {
            setIsSlow(true);
        }, delay)
        return () => {clearTimeout(timer); setIsSlow(false)}
    }, [isLoading, delay])
    return isLoading && isSlow;
}