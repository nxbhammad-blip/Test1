import React from 'react';
import TerminalWindow from './TerminalWindow';

const portfolioItems = [
  {
    client: 'Fintech Startup',
    challenge: 'Needed a secure and compliant infrastructure for a new payment platform.',
    results: [
      { metric: 'Deployment Frequency', value: '+450%', status: 'SUCCESS' },
      { metric: 'Lead Time for Changes', value: '-80%', status: 'SUCCESS' },
      { metric: 'Mean Time to Recovery', value: '-92%', status: 'SUCCESS' },
    ],
  },
  {
    client: 'E-commerce Giant',
    challenge: 'Struggled with scaling infrastructure during peak holiday seasons.',
    results: [
      { metric: 'Infrastructure Costs', value: '-35%', status: 'SUCCESS' },
      { metric: 'Uptime During Peak', value: '99.999%', status: 'SUCCESS' },
      { metric: 'Manual Interventions', value: '0', status: 'SUCCESS' },
    ],
  },
  {
    client: 'SaaS Provider',
    challenge: 'Monolithic application architecture was slowing down feature releases.',
    results: [
      { metric: 'Migration to Microservices', value: '100% complete', status: 'SUCCESS' },
      { metric: 'New Feature Velocity', value: '+300%', status: 'SUCCESS' },
      { metric: 'Onboarding Time', value: '-60%', status: 'SUCCESS' },
    ],
  },
    {
    client: 'Healthcare Platform',
    challenge: 'Required HIPAA-compliant logging and monitoring across all services.',
    results: [
      { metric: 'Audit Log Coverage', value: '100%', status: 'SUCCESS' },
      { metric: 'Alert Response Time', value: '< 5 minutes', status: 'SUCCESS' },
      { metric: 'Compliance Score', value: '100%', status: 'SUCCESS' },
    ],
  },
];

const PortfolioItem: React.FC<{ item: typeof portfolioItems[0] }> = ({ item }) => (
    <TerminalWindow title={`${item.client.toLowerCase()}-results`}>
        <div className="text-sm font-mono">
            <p className="mb-4"><span className="text-gray-500"># Challenge: </span>{item.challenge}</p>
            <p className="text-gray-100 font-bold mb-2">$ ./get-results</p>
            <div className="space-y-1 pl-2">
                {item.results.map((result, index) => (
                    <div key={index} className="flex justify-between">
                        <span className="text-gray-400">{result.metric}:</span>
                        <span className="text-white">{result.value}
                            <span className="text-green-400 ml-2">[{result.status}]</span>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    </TerminalWindow>
);


const Portfolio: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 border-y border-gray-200">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-mono">./show-case-studies</h2>
            <p className="text-gray-600 mt-2">Proven results from our AWS DevOps engagements.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <PortfolioItem key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;