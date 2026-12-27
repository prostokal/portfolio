import '../../scss/blocks/_title.scss';
import './Promo.scss';

import backgroundB from '../../assets/img/promo/nnnn.webp'
import backgroundS from '../../assets/img/promo/nnn-small.webp'

import gsap from '../../libs/gsap';
import { Button } from '../../components/Button/Button';
import { scrollTo } from '../../libs/lenis';

import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';

export function Promo()  {

    useGSAP(() => {
        let split = SplitText.create(".promo__title", { type: "chars"});
        const tl = gsap.timeline();
    
        tl.to(".promo__content", {
            x: -30,
            opacity: 0,
            scrollTrigger: {
                trigger: ".promo",
                start: "top top",
                scrub: true,
            }
        })
        tl.from(".promo__portrait", {
            opacity: 0,
            scale: 1.08,
            duration: 1.2,
        }).from(split.chars, {
            x: 80,
            opacity: 0,
            duration: 0.7,
            stagger: 0.03,
        }, 0.2)
        .from([".promo__subtitle", ".promo__offer", ".promo__cta", ".promo__link"], {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.08,
            clearProps: 'all',
        }, 0.7)
        return () => split.revert();
    })
    return (
        <section className="promo">
        <div className="container">
            
            <div className="promo__content">
                <div className="title title_fz16 promo__subtitle">NIKITA VOLOKHOV</div>
                <h1 className="title title_fz48 promo__title">WEBSITES <br /> & WEB APPS</h1>
                <p className="promo__offer">For small businesses, <span>from design to launch</span></p>
                <Button className="promo__cta" />
                <nav className="promo__btns">
                    <a href="#portfolio" onClick={(event) => scrollTo(event)} className="promo__link"><span className="promo__link-number">[01]</span> <span className="line">Work</span></a>
                    <a href="#services" onClick={(event) => scrollTo(event)} className="promo__link"><span className="promo__link-number">[02]</span> <span className="line">Services</span></a>
                    <a href="#contacts" onClick={(event) => scrollTo(event)} className="promo__link"><span className="promo__link-number">[03]</span> <span className="line">Contacts</span></a>
                </nav>
            </div>

            <div className="promo__portrait">
                <picture>
                    <source media="(max-width: 992px)" srcSet={backgroundS}></source>
                    <img
                        src={backgroundB}
                        alt="Nikita Volokhov"
                        fetchPriority="high"
                        onLoad={(event) => event.currentTarget.classList.add('is-loaded')}
                    />
                </picture>
            </div>

        </div>
    </section>
    )
}