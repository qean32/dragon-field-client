import {
    Carousel,
    MainBanner,
    ForAuthors,
    ForMasters,
    HowItWorks,
    Categories,
    LargeLogo,
    FeaturedAuthors,
    WhyItMatters,
} from '@/component/widget/main';

export const About = () => (
    <main>
        <MainBanner />
        <Carousel />
        <WhyItMatters />
        <ForAuthors />
        <ForMasters />
        <HowItWorks />
        <Categories />
        <LargeLogo />
        <FeaturedAuthors />
    </main>
);
