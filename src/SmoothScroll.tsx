import { useEffect, useRef } from "react";

// type ScrollBox = {
//     y: number,
//     vy: number,
// }

// const SPRING = 0.08
// const DAMPING = 0.82

export default function SmoothScroll(){
    const scrollDir = useRef(0)

    useEffect(()=>{
        // const onScroll = (e: Event) => {
        //     scrollDir.current += window.scrollY
        // };

        // window.addEventListener("scroll", onScroll, { passive: true });
    },[scrollDir])

    return(
        <div>

        </div>
    );
}