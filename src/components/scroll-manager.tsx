import type { Maybe } from '@/models';
import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * @function ScrollManagerComponent
 * @description Scrolls to the section named in the URL fragment, such as '/#projects', or to the top of the page when there is none, every time the route changes. The browser cannot do it on its own, as the sections do not exist yet when it reads the fragment.
 */
function ScrollManagerComponent(): null {
    const { pathname, hash } = useLocation();

    useEffect((): void => {
        const target: Maybe<HTMLElement> = hash ? document.getElementById(hash.slice(1)) : null;

        if (target) {
            target.scrollIntoView();
            return;
        }
        window.scrollTo({ top: 0 });
    }, [pathname, hash]);

    return null;
}

export default ScrollManagerComponent;
