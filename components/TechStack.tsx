import React, { useState } from 'react';
import {
  AnsibleIcon, AwsCodebuildIcon, AwsCloudformationIcon, DockerIcon, GithubIcon, GitIcon,
  JenkinsIcon, KubernetesIcon, NewRelicIcon, PrometheusIcon, SonarqubeIcon, TerraformIcon, BitbucketIcon, AwsEksIcon, GithubActionsIcon
} from './icons/TechStackIcons';

const techCategories = [
  {
    title: 'CI/CD & Automation',
    technologies: [
      { name: 'Jenkins', icon: <JenkinsIcon /> },
      { name: 'GitHub Actions', icon: <GithubActionsIcon /> },
      { name: 'Ansible', icon: <AnsibleIcon /> },
      { name: 'AWS CodeBuild', icon: <AwsCodebuildIcon /> },
    ]
  },
  {
    title: 'Containerization & Orchestration',
    technologies: [
      { name: 'Docker', icon: <DockerIcon /> },
      { name: 'Kubernetes', icon: <KubernetesIcon /> },
      { name: 'Amazon EKS', icon: <AwsEksIcon /> },
    ]
  },
  {
    title: 'Infrastructure as Code',
    technologies: [
      { name: 'Terraform', icon: <TerraformIcon /> },
      { name: 'AWS CloudFormation', icon: <AwsCloudformationIcon /> },
    ]
  },
  {
    title: 'Monitoring & Observability',
    technologies: [
      { name: 'Prometheus', icon: <PrometheusIcon /> },
      { name: 'New Relic', icon: <NewRelicIcon /> },
      { name: 'SonarQube', icon: <SonarqubeIcon /> },
    ]
  },
  {
    title: 'Source Control',
    technologies: [
      { name: 'Git', icon: <GitIcon /> },
      { name: 'GitHub', icon: <GithubIcon /> },
      { name: 'Bitbucket', icon: <BitbucketIcon /> },
    ]
  },
];

const TechStack: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = techCategories[activeIndex];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Automation Stack
          </h2>
          <p className="text-gray-600 mt-4">
            We leverage a powerful ecosystem of industry-leading tools and platforms to build, scale, and manage your infrastructure efficiently. Click a category to see the tech.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          <div className="w-full md:w-1/3">
            <div className="space-y-1">
              {techCategories.map((category, index) => (
                <button
                  key={category.title}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left p-4 rounded-md transition-all duration-200 text-base font-semibold border-l-4 ${
                    activeIndex === index 
                    ? 'bg-gray-800 border-orange-500 text-white shadow-lg' 
                    : 'bg-transparent border-transparent text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>
          <div className="w-full md:w-2/3">
            <div className="p-6 border border-gray-200 rounded-lg h-full">
              {activeCategory && (
                <div key={activeCategory.title} className="animate-fade-in grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
                  {activeCategory.technologies.map(tech => (
                    <div key={tech.name} className="flex flex-col items-center text-center w-24">
                      <div className="w-16 h-16 flex items-center justify-center text-gray-600">
                        {tech.icon}
                      </div>
                      <p className="text-sm font-medium text-gray-700 mt-2">{tech.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;