import React, { useState } from 'react';
import { TimeIcon, FailureIcon, CostIcon, UptimeIcon, VelocityIcon, SecurityIcon } from './icons/MetricIcons';

const problemSolutionData = [
  {
    id: 1,
    problem: "Slow Deployment Cycles",
    challenge: "Long and inefficient release cycles delay innovation, making it difficult to keep up with business demands.",
    solution: "We implement automated, streamlined CI/CD pipelines and workflows to accelerate software delivery and improve agility.",
    metrics: [
      { value: '50%', label: 'Faster Time-to-Market', icon: <TimeIcon /> },
      { value: '60%', label: 'Fewer Deployment Failures', icon: <FailureIcon /> }
    ]
  },
  {
    id: 2,
    problem: "Siloed Development & Operations Teams",
    challenge: "Poor communication and conflicting priorities between teams lead to bottlenecks and a blame culture.",
    solution: "We foster a collaborative DevOps culture by integrating teams, standardizing tools, and creating shared goals for accountability.",
    metrics: [
        { value: '30%', label: 'Increased Team Velocity', icon: <VelocityIcon /> },
        { value: '45%', label: 'Reduced Rework', icon: <FailureIcon /> }
    ]
  },
  {
    id: 3,
    problem: "Scaling Infrastructure Efficiently",
    challenge: "Manual infrastructure provisioning is slow, error-prone, and cannot keep up with application demand, leading to downtime or overspending.",
    solution: "Using Infrastructure as Code (IaC), we enable automated, repeatable, and scalable environment creation on AWS.",
    metrics: [
        { value: '99.99%', label: 'Improved System Uptime', icon: <UptimeIcon /> },
        { value: '40%', label: 'Reduced Infrastructure Costs', icon: <CostIcon /> }
    ]
  },
  {
    id: 4,
    problem: "Security & Compliance Risks",
    challenge: "Integrating security late in the development cycle is costly and leaves applications vulnerable to threats.",
    solution: "Our DevSecOps approach embeds security practices and automated checks throughout the CI/CD pipeline from the very start.",
    metrics: [
        { value: '70%', label: 'Fewer Security Vulnerabilities', icon: <SecurityIcon /> },
        { value: '50%', label: 'Faster Compliance Audits', icon: <TimeIcon /> }
    ]
  },
  {
    id: 5,
    problem: "Legacy System Modernization",
    challenge: "Outdated, monolithic applications are difficult to update, scale, and maintain, hindering business innovation.",
    solution: "We devise and execute strategies to modernize applications by breaking them down into microservices and leveraging cloud-native AWS services.",
     metrics: [
        { value: '4x', label: 'Faster Feature Delivery', icon: <VelocityIcon /> },
        { value: '60%', label: 'Lower Maintenance Costs', icon: <CostIcon /> }
    ]
  }
];

const ProblemSolution: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = problemSolutionData[activeIndex];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Top DevOps Challenges Every Business Faces</h2>
            <p className="text-gray-600 mt-4">Slow deployments, outdated systems, and unreliable infrastructure can hold your business back. These common DevOps roadblocks can hinder growth, reduce efficiency, and increase operational costs—but with the right strategy, they can be overcome.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Left Side - Problems List */}
          <div className="w-full md:w-1/3">
            <div className="space-y-1">
              {problemSolutionData.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left p-4 rounded-md transition-all duration-200 text-base font-semibold border-l-4 ${
                    activeIndex === index 
                    ? 'bg-gray-800 border-orange-500 text-white shadow-lg' 
                    : 'bg-transparent border-transparent text-gray-600 hover:bg-gray-100'
                  }`}
                >
                    <span className={`mr-3 ${activeIndex === index ? 'text-orange-400' : 'text-gray-500'}`}>{`0${index + 1}`}</span>
                    {item.problem}
                </button>
              ))}
            </div>
          </div>
          
          {/* Right Side - Solution & Result */}
          <div className="w-full md:w-2/3">
             <div className="h-full">
                {activeItem && (
                    <div key={activeItem.id} className="animate-fade-in">
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Challenge</h4>
                            <p className="text-gray-700 mb-8">{activeItem.challenge}</p>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Solution</h4>
                            <p className="text-gray-700 mb-8">{activeItem.solution}</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                            {activeItem.metrics.map((metric, index) => (
                                <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center">
                                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mr-4">
                                        {metric.icon}
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                                        <p className="text-sm text-gray-600">{metric.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;