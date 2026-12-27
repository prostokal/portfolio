import './Services.scss';

import { Arrow } from '../../components/Arrow/Arrow';
import { SectionHead } from '../../components/SectionHead/SectionHead';

import { useGSAP } from '@gsap/react';
import { reveal } from '../../libs/reveal';
import { whatsappWith } from '../../data/contacts';

const services = [
    {
        title: 'Business website',
        price: 'From €240',
        text: 'Your services, photos, prices and contacts on a fast page that works well on a phone.',
        message: 'Hi Nikita! I need a website for my business. My business is: ',
    },
    {
        title: 'Booking & web apps',
        price: 'Fixed quote',
        text: 'Online requests, customer accounts, payments and an admin panel.',
        message: 'Hi Nikita! I need a booking system or web app. What it should do: ',
    },
    {
        title: 'Development for teams',
        price: 'Fixed quote',
        text: 'New features, fixes and integrations in React, Next.js and Supabase, for agencies and product teams.',
        message: 'Hi Nikita! We need help with development. Our project is: ',
    },
];

const steps = [
    {
        title: 'We agree on the scope',
        text: 'You tell me what you need and get a fixed price before the work starts.',
    },
    {
        title: 'I design and build',
        text: 'You follow the progress on a private link and give feedback.',
    },
    {
        title: 'You approve, it goes live',
        text: 'You pay after your approval, and the site opens on your domain.',
    },
];

export function Services() {
    useGSAP(() => {
        reveal('.services__item', { y: 30, stagger: 0.12 }, '.services__list');
        reveal('.services__step', { y: 30, stagger: 0.12 }, '.services__steps');
    });

    return (
        <section className="services" id="services">
            <div className="container">
                <SectionHead number="02" title="Services" />

                <ul className="services__list">
                    {services.map((service) => (
                        <li className="services__item" key={service.title}>
                            <h3 className="services__item-title">{service.title}</h3>
                            <p className="services__item-text">{service.text}</p>
                            <div className="services__item-aside">
                                <div className="services__item-price">{service.price}</div>
                                <a
                                    href={whatsappWith(service.message)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="services__ask"
                                    aria-label={`Ask on WhatsApp: ${service.title}`}>
                                    <span className="services__ask-body">Ask on WhatsApp <Arrow /></span>
                                </a>
                            </div>
                        </li>
                    ))}
                </ul>

                <h3 className="services__subtitle">How it works</h3>
                <ol className="services__steps">
                    {steps.map((step, i) => (
                        <li className="services__step" key={step.title}>
                            <div className="services__step-number" aria-hidden="true">{i + 1}</div>
                            <h4 className="services__step-title">{step.title}</h4>
                            <p className="services__step-text">{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
