import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import FeaturedLodges from '../components/FeaturedLodges';
import HowItWorks from '../components/HowItWorks';
import Testimonial from '../components/Testimonial';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      <Header />
      <Hero />
      <Features />
      <FeaturedLodges />
      <HowItWorks />
      <Testimonial />
      <CTA />
      <Footer />
    </div>
  );
}

export default Home;
