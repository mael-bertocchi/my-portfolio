import HomeAboutSection from '@/pages/home/sections/about';
import HomeContactSection from '@/pages/home/sections/contact';
import HomeEducationSection from '@/pages/home/sections/education';
import HomeExperienceSection from '@/pages/home/sections/experience';
import HomeExpertiseSection from '@/pages/home/sections/expertise';
import HomeHeroSection from '@/pages/home/sections/hero';
import HomeProjectSection from '@/pages/home/sections/projects';
import { useDocumentTitle } from '@utils/i18n';
import { type JSX } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * @function HomePage
 * @description The component serves as the main entry point for the portfolio website.
 */
function HomePage(): JSX.Element {
    const { t } = useTranslation();

    useDocumentTitle(t('meta.title'));

    return (
        <main>
            <HomeHeroSection />
            <HomeAboutSection />
            <HomeExpertiseSection />
            <HomeExperienceSection />
            <HomeProjectSection />
            <HomeEducationSection />
            <HomeContactSection />
        </main>
    );
}

export default HomePage;
