import React, { useState, useEffect } from 'react';
import TerminalWindow from './TerminalWindow';

const commands = [
  './search --keyword "AWS DevOps Experts"',
  './search --keyword "CI/CD Pipeline Automation"',
  './search --keyword "Infrastructure as Code (IaC)"',
  './search --keyword "Kubernetes & EKS Solutions"',
];

const Hero: React.FC = () => {
  const [currentCommand, setCurrentCommand] = useState('');
  const [commandIndex, setCommandIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const type = () => {
      const fullCommand = commands[commandIndex];
      
      if (isDeleting) {
        setCurrentCommand(fullCommand.substring(0, letterIndex - 1));
        setLetterIndex(letterIndex - 1);
        if (letterIndex -1 === 1) { // After './'
          setIsDeleting(false);
          setCommandIndex((prev) => (prev + 1) % commands.length);
        }
      } else {
        setCurrentCommand(fullCommand.substring(0, letterIndex + 1));
        setLetterIndex(letterIndex + 1);
        if (letterIndex + 1 === fullCommand.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }
    };

    const typingSpeed = isDeleting ? 50 : 100;
    const timeout = setTimeout(type, typingSpeed);
    return () => clearTimeout(timeout);
  }, [letterIndex, isDeleting, commandIndex]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(`Executing contact request for: ${email}`);
    alert(`Thank you! We will contact ${email} shortly.`);
    setEmail('');
  };

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          Deploy Faster. Scale Smarter.
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Project Next Bridge provides elite AWS DevOps solutions to accelerate your development lifecycle and optimize cloud infrastructure.
        </p>
        
        <div className="flex justify-center items-center gap-4 md:gap-8 flex-wrap mb-12">
            <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>AWS Certified Engineers</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <span>100+ Projects Deployed</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>99% Client Satisfaction</span>
            </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <TerminalWindow title="nextbridge-cli">
            <div className="text-left font-mono">
              <div className="flex items-center">
                <span className="text-green-400">user@nextbridge</span>
                <span className="text-gray-500">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-gray-500">$</span>
                <span className="pl-2 text-gray-100">{currentCommand}</span>
                <span className="bg-gray-100 w-2 h-5 animate-ping ml-1"></span>
              </div>
            </div>
          </TerminalWindow>
        </div>
        
        <form onSubmit={handleSubmit} id="contact" className="mt-12 max-w-xl mx-auto">
           <label htmlFor="email-hero" className="sr-only">Email</label>
           <div className="flex items-center p-2 bg-[#161B22] border border-gray-700 rounded-md font-mono">
                <span className="text-green-400 pl-2">contact</span>
                <span className="text-gray-100 px-1">--email</span>
                <input
                    id="email-hero"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='"your@email.com"'
                    required
                    className="flex-grow bg-transparent text-gray-100 focus:outline-none placeholder-gray-500 mx-2"
                />
                <button type="submit" className="bg-[#FF8800] text-black font-bold py-2 px-4 rounded-md hover:bg-orange-500 transition-colors duration-300">
                    Execute
                </button>
            </div>
        </form>
      </div>
    </section>
  );
};

export default Hero;