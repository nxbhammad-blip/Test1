import React from 'react';
import { AwsPartnerIcon, CertifiedIcon, SecurityIcon, ExperienceIcon } from './icons/BadgeIcons';

const Badge: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex flex-col items-center text-center p-4">
        <div className="w-16 h-16 text-[#FF8800] mb-4">
            {icon}
        </div>
        <h4 className="text-xl font-bold text-gray-900 mb-2">{title}</h4>
        <p className="text-gray-600 text-sm max-w-xs">{children}</p>
    </div>
);

const TrustBadges: React.FC = () => {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Partner With Us?</h2>
                    <p className="text-gray-600 mt-2">Our expertise is certified and battle-tested.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    <Badge icon={<AwsPartnerIcon />} title="AWS Advanced Partner">
                        Official recognition of our deep expertise and successful track record on AWS.
                    </Badge>
                    <Badge icon={<CertifiedIcon />} title="Certified Engineers">
                        Our team holds multiple top-tier AWS certifications, ensuring best practices.
                    </Badge>
                    <Badge icon={<SecurityIcon />} title="DevSecOps Approach">
                        We build security into every layer of your infrastructure from day one.
                    </Badge>
                    <Badge icon={<ExperienceIcon />} title="Decade of Experience">
                        Leverage our 10+ years of dedicated experience in cloud and DevOps automation.
                    </Badge>
                </div>
            </div>
        </section>
    );
};

export default TrustBadges;