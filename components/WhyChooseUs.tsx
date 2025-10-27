import React from 'react';
import { ExpertiseIcon, BusinessGrowthIcon, PartnershipIcon, ProcessIcon } from './icons/WhyChooseUsIcons';

const benefits = [
    {
        icon: <ExpertiseIcon />,
        title: "Unmatched AWS Expertise",
        description: "As an AWS Advanced Partner, our certified engineers possess deep, specialized knowledge to architect and manage robust, scalable, and cost-effective cloud solutions that follow best practices."
    },
    {
        icon: <BusinessGrowthIcon />,
        title: "Results-Driven Approach",
        description: "We focus on your business outcomes. Our DevOps strategies are designed not just for technical excellence, but to directly impact your bottom line by increasing deployment velocity and reducing operational costs."
    },
    {
        icon: <PartnershipIcon />,
        title: "Seamless Team Integration",
        description: "We work as a true extension of your team. Through transparent communication and shared goals, we foster a collaborative environment to ensure our solutions perfectly align with your development lifecycle."
    },
    {
        icon: <ProcessIcon />,
        title: "Proven, Transparent Process",
        description: "With over 100 successful projects, our battle-tested processes ensure predictable results. You get full visibility into project progress, from initial audit to final deployment and ongoing support."
    }
];

const BenefitCard: React.FC<{ benefit: typeof benefits[0] }> = ({ benefit }) => (
    <div className="bg-slate-50 border border-gray-200 rounded-lg p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="w-16 h-16 text-[#FF8800] mx-auto mb-4">
            {benefit.icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
        <p className="text-gray-600">
            {benefit.description}
        </p>
    </div>
);

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-mono">
            Why Project_Next_Bridge?
          </h2>
          <p className="text-gray-600 mt-4">
            Your infrastructure is the backbone of your business. Partner with a team that combines deep technical expertise with a sharp focus on your strategic goals.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
                <BenefitCard key={index} benefit={benefit} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
