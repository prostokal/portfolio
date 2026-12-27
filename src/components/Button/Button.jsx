import './Button.scss';

import { Arrow } from '../Arrow/Arrow';
import { WHATSAPP } from '../../data/contacts';

// The main action of the site. `onColor` is for the blue background.
export function Button({ className = '', onColor = false }) {
    return (
        <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className={['button', onColor && 'button_on-color', className].filter(Boolean).join(' ')}>
            <span className="button__body">
                <span className="button__label">Message me on WhatsApp</span>
                <span className="button__side"><Arrow /></span>
            </span>
        </a>
    );
}
