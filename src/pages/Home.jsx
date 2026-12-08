
import ClientLogos from "../components/ClientLogos";
import FeaturedWork from "../components/FeaturedWork";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import LegacySection from "../components/LegacyStacked";
import NextHero from "../components/NextHero";
import OurServices from "../components/OurServices";
import ServicesMarquee from "../components/ServicesMarquee";
import SnakeText from "../components/SnakeText";
import WhatsNew from "../components/WhatsNew";



const Home = () => {
    return (
        <div className=" text-white font-sans">
          
            <Hero />
            <ClientLogos></ClientLogos>
            <NextHero></NextHero>
            <FeaturedWork></FeaturedWork>
            <OurServices></OurServices>
            <ServicesMarquee></ServicesMarquee>
            <LegacySection></LegacySection>
            <WhatsNew></WhatsNew>
            <SnakeText></SnakeText>
            <Footer></Footer>
        </div>
    );
};

export default Home;