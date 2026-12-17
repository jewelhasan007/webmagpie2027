
import ClientLogos from "../components/ClientLogos";
import FeaturedWork from "../components/FeaturedWork";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import LegacySection from "../components/LegacyStacked";
import NextHero from "../components/NextHero";
import OurServices from "../components/OurServices";
import Seo from "../components/Seo";
import ServicesMarquee from "../components/ServicesMarquee";
import SnakeText from "../components/SnakeText";
import WhatsNew from "../components/WhatsNew";



const Home = () => {
    return (
        <div className=" text-white font-sans">
            <Seo page="home"></Seo>
            <Hero />
            <OurServices></OurServices>
            {/* <NextHero></NextHero> */}
            <FeaturedWork></FeaturedWork>
            <ServicesMarquee></ServicesMarquee>
            <LegacySection></LegacySection>
            <WhatsNew></WhatsNew>
            <ClientLogos></ClientLogos>
            <SnakeText></SnakeText>
        </div>
    );
};

export default Home;