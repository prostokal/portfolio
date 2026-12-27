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

// Opens a picture from top to bottom.
export function openPicture(frame, trigger) {
    if (isCalm()) return;

    const scrollTrigger = { trigger, start: 'clamp(top 80%)', once: true };

    gsap.fromTo(frame,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger });
    gsap.from(frame.querySelector('img'), { scale: 1.12, duration: 1.6, ease: 'power3.out', clearProps: 'transform', scrollTrigger });
}
