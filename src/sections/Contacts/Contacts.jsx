import './Contacts.scss';

import { Button } from '../../components/Button/Button';
import { SectionHead } from '../../components/SectionHead/SectionHead';
import { EMAIL } from '../../data/contacts';

import { useGSAP } from '@gsap/react';
import { reveal } from '../../libs/reveal';

export function Contacts() {
    useGSAP(() => {
        reveal('.contacts__main > *', { y: 30, stagger: 0.1 }, '.contacts__main');
        reveal('.contacts__about', { y: 30, delay: 0.2 }, '.contacts__main');
    });

    return (
        <footer className="contacts" id="contacts">
            <div className="container">
                <div className="contacts__content">
                    <div className="contacts__main">
                        <SectionHead number="03" title="Tell me what you need" />
                        <Button className="contacts__button" onColor />
                        <p className="contacts__email">
                            or <a href={`mailto:${EMAIL}`} className="contacts__email-link">send me an email</a>
                        </p>
                    </div>

                    <div className="contacts__about">
                        <p>
                            I&apos;m Nikita Volokhov, a web developer based in the Netherlands.
                            I take a project from design to launch, so you deal with one person all the way.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
