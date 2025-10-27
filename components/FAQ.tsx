import React, { useState } from 'react';

const faqData = [
  {
    question: "What kind of AWS services do you specialize in?",
    answer: "We specialize in the full suite of AWS DevOps services, including CI/CD (CodePipeline, CodeBuild, CodeDeploy), Infrastructure as Code (CloudFormation, CDK), containerization (ECS, EKS), serverless (Lambda), and monitoring (CloudWatch, X-Ray)."
  },
  {
    question: "How do you ensure security in the DevOps pipeline?",
    answer: "Security is integral to our process (DevSecOps). We implement security checks at every stage, including static code analysis, dependency scanning, and infrastructure compliance checks using tools like AWS Config and Inspector."
  },
  {
    question: "Can you help migrate our existing infrastructure to AWS?",
    answer: "Absolutely. We provide comprehensive migration strategies, from initial assessment and planning to execution and post-migration optimization, ensuring minimal downtime and a smooth transition to the cloud."
  },
  {
    question: "What is your pricing model?",
    answer: "We offer flexible engagement models, including project-based pricing, dedicated team retainers, and hourly consulting. We tailor our pricing to your specific needs and project scope. Contact us for a custom quote."
  }
];

const FaqItem: React.FC<{ item: typeof faqData[0]; isOpen: boolean; onClick: () => void; }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full text-left py-4 flex justify-between items-center focus:outline-none"
        onClick={onClick}
      >
        <span className={`text-lg font-medium ${isOpen ? 'text-[#FF8800]' : 'text-gray-800'}`}>{item.question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
          <svg className={`w-6 h-6 ${isOpen ? 'text-[#FF8800]' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="pb-4 text-gray-600">
          {item.answer}
        </p>
      </div>
    </div>
  );
};


const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    
  return (
    <section className="py-20 bg-slate-50 border-t border-gray-200">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-gray-600 mt-2 font-mono">./help --all</p>
        </div>
        <div className="space-y-4">
            {faqData.map((item, index) => (
                <FaqItem 
                    key={index} 
                    item={item} 
                    isOpen={openIndex === index}
                    onClick={() => handleToggle(index)}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;