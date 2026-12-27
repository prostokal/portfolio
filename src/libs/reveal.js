import { ScrollTrigger } from 'gsap/all';

import gsap from './gsap';

const isCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Plays once when the trigger comes into view. It runs by time, so a fast scroll doesn't skip it.
export function reveal(targets, vars, trigger = targets) {
    if (isCalm()) return;

    gsap.from(targets, {
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'all',
        ...vars,
        scrollTrigger: { trigger, start: 'clamp(top 85%)', once: true },
    });
}

// The whole picture fades in and rises a little, but only once it has fully arrived: no half-drawn pictures.
export function revealPicture(frame, trigger) {
    if (isCalm()) return;

    const image = frame.querySelector('img');
    const show = gsap.fromTo(frame,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', clearProps: 'opacity,transform', paused: true });

    ScrollTrigger.create({
        trigger,
        start: 'clamp(top 85%)',
        once: true,
        onEnter: () => image.decode().catch(() => {}).then(() => show.play()),
    });
}
