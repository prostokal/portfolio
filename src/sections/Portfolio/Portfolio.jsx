import './Portfolio.scss';

import { projects } from '../../data/projects';
import { Arrow } from '../../components/Arrow/Arrow';
import { SectionHead } from '../../components/SectionHead/SectionHead';

import gsap from '../../libs/gsap';
import { useGSAP } from '@gsap/react';
import { reveal, revealPicture } from '../../libs/reveal';

// Pages of this site open in the same tab, everything else in a new one.
const target = (link) => (link.isPage ? {} : { target: '_blank', rel: 'noreferrer' });

export function Portfolio() {
    useGSAP(() => {
        gsap.utils.toArray('.project').forEach((row) => {
            revealPicture(row.querySelector('.project__picture'), row);
            reveal(row.querySelectorAll('.project__info > *'), { y: 24, stagger: 0.07, delay: 0.12 }, row);
        });
    });

    return (
        <section className="portfolio" id="portfolio">
            <div className="container">
                <SectionHead number="01" title="Work" />

                {projects.map((project) => (
                    <article className="project" key={project.id}>
                        <a
                            href={project.links[0].href}
                            {...target(project.links[0])}
                            className="project__picture"
                            tabIndex={-1}
                            aria-hidden="true">
                            <img src={project.image} width="1800" height="1125" alt="" />
                            <span className="project__open"><Arrow /></span>
                        </a>
                        <div className="project__info">
                            <h3 className="project__title">{project.title}</h3>
                            <div className="project__tech">{[project.type, ...project.techList].join(' / ')}</div>
                            <p className="project__text">{project.description}</p>
                            <div className="project__links">
                                {project.links.map((link) => (
                                    <a key={link.href} href={link.href} {...target(link)} className="arrow-link">
                                        <span className="line">{link.label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
