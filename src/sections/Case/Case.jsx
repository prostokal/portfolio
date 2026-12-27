import './Case.scss';

import { useRef, useState } from 'react';

import gsap from '../../libs/gsap';
import { lenis } from '../../libs/lenis';
import { Button } from '../../components/Button/Button';
import { reveal } from '../../libs/reveal';
import { useGSAP } from '@gsap/react';

import home from '../../assets/img/morrow/home.webp';
import homeSmall from '../../assets/img/morrow/home-480.webp';
import item from '../../assets/img/morrow/item.webp';
import itemSmall from '../../assets/img/morrow/item-480.webp';
import cart from '../../assets/img/morrow/cart.webp';
import cartSmall from '../../assets/img/morrow/cart-480.webp';
import details from '../../assets/img/morrow/details.webp';
import detailsSmall from '../../assets/img/morrow/details-480.webp';

const facts = [
    {
        title: 'Task',
        text: 'Cleaners quote by message: what is it, how big, can you send a photo? Every job starts with a long chat.',
    },
    {
        title: 'What I made',
        text: 'A page where the customer picks an item, adds photos, sees a starting price and chooses a day. And an admin panel for the owner.',
    },
    {
        title: 'Result',
        text: 'A live product in four languages, with online payments, e-mails and staff accounts. Designed and built by me from start to finish.',
    },
];

const steps = [
    {
        title: 'Pick what to clean',
        text: 'The customer sees each item with its starting price.',
        src: home,
        small: homeSmall,
        alt: 'Morrow: choosing what to clean',
    },
    {
        title: 'Set it up',
        text: 'Size, fabric, condition and photos. The estimate updates along the way.',
        src: item,
        small: itemSmall,
        alt: 'Morrow: size, fabric and condition with a price',
    },
    {
        title: 'Check the order',
        text: 'Everything in one list with a total. Payment comes after the service.',
        src: cart,
        small: cartSmall,
        alt: 'Morrow: the order with its total',
    },
    {
        title: 'Leave the details',
        text: 'Where and when to come. The owner gets a complete request.',
        src: details,
        small: detailsSmall,
        alt: 'Morrow: contact details and address',
    },
];

export function Case() {
    const [active, setActive] = useState(0);
    const flow = useRef(null);
    const strip = useRef(null);

    useGSAP(() => {
        gsap.from('.case__intro > *, .case__fact', { opacity: 0, y: 30, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'all' });
        reveal('.case__end > *', { y: 30, stagger: 0.1 }, '.case__end');

        // The phone stays in place while the page scrolls through the steps.
        gsap.fromTo('.case__progress-line', { scaleX: 0 }, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: flow.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                onUpdate: ({ progress }) => {
                    setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
                },
            },
        });
    });

    useGSAP(() => {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        gsap.to(strip.current, {
            xPercent: (-100 / steps.length) * active,
            duration: calm ? 0 : 0.7,
            ease: 'power3.out',
            overwrite: true,
        });
    }, [active]);

    const goTo = (index) => {
        const { top, height } = flow.current.getBoundingClientRect();
        const distance = height - window.innerHeight;

        lenis.scrollTo(window.scrollY + top + (distance * (index + 0.5)) / steps.length);
    };

    return (
        <main className="case">
            <div className="container">
                <div className="case__content">
                    <div className="case__intro">
                        <a href="/#portfolio" className="arrow-link arrow-link_back"><span className="line">Back to work</span></a>
                        <h1 className="case__headline">Morrow</h1>
                        <p className="case__lead">Booking for mobile cleaners, without long chats.</p>
                        <a href="https://morrowbooking.com" target="_blank" rel="noreferrer" className="arrow-link"><span className="line">Live site</span></a>
                    </div>
                    <ul className="case__facts">
                        {facts.map((fact) => (
                            <li className="case__fact" key={fact.title}>
                                <h2 className="case__fact-title">{fact.title}</h2>
                                <p className="case__fact-text">{fact.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="case__flow" ref={flow}>
                    <div className="case__stage">
                        <div className="case__guide">
                            <ol className="case__steps">
                                {steps.map((step, i) => (
                                    <li className={'case__step' + (i === active ? ' active' : '')} key={step.title}>
                                        <div className="case__step-number">{i + 1}</div>
                                        <div>
                                            <button
                                                type="button"
                                                className="case__step-title"
                                                aria-current={i === active ? 'step' : undefined}
                                                onClick={() => goTo(i)}>
                                                {step.title}
                                            </button>
                                            <p className="case__step-text">{step.text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                            <div className="case__progress">
                                <div className="case__progress-line"></div>
                            </div>
                        </div>

                        <div className="case__phone">
                            <div className="case__strip" ref={strip}>
                                {steps.map((step, i) => (
                                    <img
                                        key={step.title}
                                        className="case__screen"
                                        src={step.src}
                                        srcSet={`${step.small} 480w, ${step.src} 720w`}
                                        sizes="(max-width: 768px) 70vw, 30vw"
                                        width="720"
                                        height="1558"
                                        alt={step.alt}
                                        aria-hidden={i !== active}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="case__end">
                <h2 className="case__end-title">Need something like this?</h2>
                <Button onColor />
            </section>
        </main>
    );
}
