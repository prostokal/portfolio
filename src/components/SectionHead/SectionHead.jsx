import '../../scss/blocks/_section.scss';

export function SectionHead({ number, title }) {
    return (
        <div className="section-head">
            <div className="section-head__number" aria-hidden="true">[{number}]</div>
            <h2 className="section-head__title">{title}</h2>
        </div>
    );
}
