import Faqs from '@/components/Faqs';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Integrations from '@/components/Integrations';
import Introdaction from '@/components/Introdaction';
import LogoTicker from '@/components/LogoTicker';
import Navbar from '@/components/Navbar'


const Homepage  = () => {
  return (
    <>
    <Navbar/>
    <Hero/>
    <LogoTicker/>
    <Introdaction/>
    <Features/>
    <Integrations/>
    <Faqs/>
    <Footer/>
    </>
  )
}

export default Homepage;