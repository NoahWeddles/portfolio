import { useEffect, useRef } from "react";

type ScrollBox = {
    y: number,
    vy: number,
}

const SPRING = 0.08
const DAMPING = 0.82

export default function SmoothScroll(){
    const lastY = useRef(0)
    const scrollDir = useRef(0)

    useEffect(()=>{
        lastY.current = window.scrollY;
        const onScroll = (e: Event) => {
            const y = window.scrollY;
            scrollDir.current = y > lastY.current ? 1 : -1 ;
            lastY.current = y;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    },[])

    return(
        <div>

        </div>
    );
}