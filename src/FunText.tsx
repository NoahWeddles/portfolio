import { useEffect, useRef, useState } from "react";

type Character = {
    x: number; y: number;
    ox: number; oy: number;
    vx: number; vy: number;
    rot: number; vr: number;
}

const RADIUS = 80
const PUSH = 2
const SPRING = 0.08
const DAMPING = 0.82

export default function FunText({ text }: { text: string }) {
    const chars = text.split("");

    const containerRef = useRef<HTMLDivElement>(null);
    const spanRefs = useRef<(HTMLSpanElement|null)[]>([])
    const mouse = useRef<{x:number;y:number} | null>(null);

    useEffect(()=>{
        const container = containerRef.current!;
        const spans = spanRefs.current;

        const characters: Character[] = chars.map(() => ({
            x: 0, y: 0, ox: 0, oy: 0, vx: 0, vy: 0, rot: 0, vr: 0
        }))

        const measure = () => {
            spans.forEach((el, i) => {
                if (!el) return;
                characters[i].x = el.offsetLeft + el.offsetWidth / 2;
                characters[i].y = el.offsetTop + el.offsetHeight / 2;
            });
        };

        measure();
        window.addEventListener("resize", measure);

        const onMove = (e: PointerEvent) => {
            const rect = container.getBoundingClientRect();
            mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        };

        const onLeave = () => { mouse.current = null; };
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeave);

        //Animation

        let frame = requestAnimationFrame(function tick(){
            const m = mouse.current;

            characters.forEach((c,i)=>{
                const el = spans[i]
                if (!el) return;
                
                //push it away from the mouse
                if(m){
                    const dx = c.x + c.ox - m.x
                    const dy = c.y + c.oy - m.y

                    const dist = Math.hypot(dx,dy)

                    //Set Bounds
                    if(dist < RADIUS && dist > 0.001){
                        const force = (1-dist/RADIUS) * PUSH;

                        c.vx += (dx/dist)*force;
                        c.vy += (dy / dist) * force;
                        c.vr += (dx / dist) * force * 3;
                    }
                }

                //Spring with damp
                c.vx = (c.vx - c.ox * SPRING) * DAMPING;
                c.vy = (c.vy - c.oy * SPRING) * DAMPING;
                c.vr = (c.vr - c.rot * SPRING) * DAMPING;

                c.ox += c.vx
                c.oy += c.vy
                c.rot += c.vr

                el.style.transform = `translate(${c.ox}px, ${c.oy}px) rotate(${c.rot}deg)`
            })
            frame = requestAnimationFrame(tick);
        })
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", measure);
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerleave", onLeave);
        }
    }, [text])


    return (
        <div ref={containerRef} aria-label={text} style={{ position: "relative" }}>
            {chars.map((char, i) => (
                <span
                    key={i}
                    aria-hidden="true"
                    ref={(el) => { spanRefs.current[i] = el; }}
                    style={{ display: "inline-block", willChange: "transform" }}
                >
                    {char === " " ? "\u00A0" : char}
                </span>
            ))}
        </div>
    );
}