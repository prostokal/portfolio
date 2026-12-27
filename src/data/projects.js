import morrow from '../assets/icons/portfolio/morrow.jpg';
import salon from '../assets/icons/portfolio/salon.jpg';
import formOne from '../assets/icons/portfolio/formOne.jpg';

// The demos themselves say that they are concept sites, not client work.
export const projects = [
    {
        id: 'morrow',
        title: 'Morrow',
        type: 'Live product',
        techList: ['Next.js', 'Supabase'],
        description: 'Online booking for mobile cleaners. The customer picks an item, sees a price and sends a request; the owner runs it all from an admin panel.',
        image: morrow,
        links: [
            { label: 'Live site', href: 'https://morrowbooking.com' },
            { label: 'How it works', href: '/morrow/', isPage: true },
        ],
    },
    {
        id: 'salon',
        title: 'Pretty Salon',
        type: 'Website',
        techList: ['React', 'GSAP'],
        description: 'One-page website for a beauty salon: treatments, prices and contacts.',
        image: salon,
        links: [{ label: 'Live demo', href: '/salon/index.html' }],
    },
    {
        id: 'form-one',
        title: 'Form One',
        type: 'Landing page',
        techList: ['JavaScript', 'GSAP'],
        description: 'Launch page for a sports car. The car turns and opens its doors as you scroll.',
        image: formOne,
        links: [{ label: 'Live demo', href: '/form-one/index.html' }],
    },
];
