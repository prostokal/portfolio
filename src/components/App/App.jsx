import './App.scss'

import { useEffect } from 'react'
import { usePreloadImage } from '../../hooks/usePreloadImage';

import { Promo } from '../../sections/Promo/Promo';
import { Portfolio } from '../../sections/Portfolio/Portfolio';
import { Services } from '../../sections/Services/Services';
import { Contacts } from '../../sections/Contacts/Contacts';

import backgroundB from '../../assets/img/promo/nnnn.webp'
import backgroundS from '../../assets/img/promo/nnn-small.webp'

import { Preloader } from '../Preloader/Preloader';

import { lenis } from '../../libs/lenis';

function App() {
    const heroImage = window.innerWidth <= 992
        ? backgroundS
        : backgroundB;
    const [isLoaded] = usePreloadImage(heroImage);

    useEffect(() => {
        if (!isLoaded) {
            lenis.stop();
            return;
        }

        lenis.start();
        // A link from another page, such as /#portfolio: the sections appear only now.
        const section = window.location.hash && document.getElementById(window.location.hash.slice(1));
        if (section) {
            lenis.resize(); // it still remembers the height of the empty page
            lenis.scrollTo(section, { immediate: true, force: true });
        }
    }, [isLoaded]);


    return (
        !isLoaded ? <Preloader/> :
        <>
            <Promo />
            <Portfolio />
            <Services />
            <Contacts />
        </>

    );
}

export default App
