import React from 'react';
import { SuccessfulProjectsIcon, SuccessRateIcon, ExpertEngineersIcon, ExperienceIcon, MicrosoftPartnerLogo, LcciLogo, AwardLogo } from './icons/StatIcons';

const stats = [
    { value: '6000+', label: 'Successful Projects', icon: <SuccessfulProjectsIcon /> },
    { value: '99%', label: 'Success Rate', icon: <SuccessRateIcon /> },
    { value: '500+', label: 'Expert Engineers', icon: <ExpertEngineersIcon /> },
    { value: '30+', label: 'Years of Experience', icon: <ExperienceIcon /> },
];


const ContactForm: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message. We will get in touch shortly!');
    };

    return (
        <section className="py-20 bg-slate-50" id="contact-form">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto p-8 bg-white rounded-lg shadow-lg border border-gray-200">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Side - Form */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">Get In Touch</h2>
                            <p className="text-gray-600 mt-2 mb-6">No risk trial, zero cost to get started | 150+ vetted developers</p>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="full-name" className="font-medium text-gray-700">Full Name*</label>
                                        <input type="text" id="full-name" placeholder="Enter your name" required className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="font-medium text-gray-700">Email Address*</label>
                                        <input type="email" id="email" placeholder="Enter your email" required className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent" />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="font-medium text-gray-700">Phone Number</label>
                                        <div className="flex mt-1">
                                            <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-md">🇺🇸</span>
                                            <input type="tel" id="phone" placeholder="Enter your number" className="w-full p-3 border border-gray-300 rounded-r-md focus:ring-2 focus:ring-orange-500 focus:border-transparent" />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="country" className="font-medium text-gray-700">Country*</label>
                                        <input type="text" id="country" placeholder="Enter your country" required className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="message" className="font-medium text-gray-700">Your Message*</label>
                                    <textarea id="message" rows={4} placeholder="Enter your message here." required className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"></textarea>
                                </div>
                                <div className="flex items-center justify-between flex-wrap gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center">
                                            <input id="get-nda" type="checkbox" className="h-4 w-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500" />
                                            <label htmlFor="get-nda" className="ml-2 block text-sm text-gray-700">Get NDA</label>
                                        </div>
                                        <div className="flex items-center">
                                            <input id="agree-tc" type="checkbox" required className="h-4 w-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500" />
                                            <label htmlFor="agree-tc" className="ml-2 block text-sm text-gray-700">I agree with <a href="#" className="text-orange-600 hover:underline">T&Cs.</a></label>
                                        </div>
                                    </div>
                                    <button type="submit" className="bg-[#FF8800] text-white font-bold py-3 px-8 rounded-md hover:bg-orange-600 transition-colors duration-300">
                                        Submit
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Right Side - Stats */}
                        <div className="bg-gray-50 p-8 rounded-lg">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Company's Stats</h2>
                            <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-8">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="flex flex-col items-center text-center">
                                        <div className="w-12 h-12 text-orange-600 mb-2">{stat.icon}</div>
                                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                        <p className="text-sm text-gray-600">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-200 pt-6">
                                <div className="flex justify-around items-center">
                                    <MicrosoftPartnerLogo className="h-10 text-gray-500" />
                                    <LcciLogo className="h-12 text-gray-500" />
                                    <AwardLogo className="h-12 text-gray-500" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;