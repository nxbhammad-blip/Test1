import React from 'react';

const CallToActionSection: React.FC = () => {
  return (
    <section className="bg-gray-800 text-white py-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Automate, Innovate, and Outperform Your Competition
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
          Don't let manual processes and outdated infrastructure hold you back. Our AWS DevOps experts build resilient, scalable, and automated pipelines that empower your teams to deliver value faster than ever before.
        </p>
        <a 
          href="#contact-form"
          className="bg-[#FF8800] text-black font-bold py-3 px-8 rounded-md hover:bg-orange-500 transition-colors duration-300 text-lg inline-block orange-glow"
        >
          Schedule a Strategy Call
        </a>
      </div>
    </section>
  );
};

export default CallToActionSection;
