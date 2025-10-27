
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import ProblemSolution from './components/ProblemSolution';
import Portfolio from './components/Portfolio';
import TechStack from './components/TechStack';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import ContactForm from './components/ContactForm';
import CallToActionSection from './components/CallToActionSection';
import WhyChooseUs from './components/WhyChooseUs';

function App() {
  return (
    <div className="bg-white text-gray-800">
      <Header />
      <main>
        <Hero />
        <ClientLogos />
        <ProblemSolution />
        <CallToActionSection />
        <Portfolio />
        <TechStack />
        <WhyChooseUs />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}

export default App;
