import React from 'react';
import { GoogleLogo, NextRollLogo, PinterestLogo, AlignLogo, AdobeLogo, RollsRoyceLogo, MotorolaLogo, JohnsonAndJohnsonLogo } from './icons/ClientLogoIcons';

const ClientLogos: React.FC = () => {
  return (
    <div className="py-16 bg-slate-50 border-y border-gray-200">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 text-center md:text-left">
            <h3 className="text-xl text-gray-700 mb-4">
              Trusted partner for startups and Fortune 500 companies.
            </h3>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <span className="font-bold text-2xl text-gray-900">Clutch</span>
              <div className="flex flex-col items-start">
                <div className="flex items-center">
                  <span className="text-orange-500">★★★★★</span>
                  <span className="font-semibold text-gray-800 ml-2">4.9/5</span>
                </div>
                <p className="text-sm text-gray-500">48 client reviews</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6">
              <div className="text-center">
                <GoogleLogo className="h-8 mx-auto text-gray-600" />
                <p className="text-xs text-gray-500 mt-2">Read case study</p>
              </div>
              <div className="text-center">
                <NextRollLogo className="h-8 mx-auto text-gray-600" />
                <p className="text-xs text-gray-500 mt-2">Watch testimonial</p>
              </div>
              <div className="text-center">
                <PinterestLogo className="h-8 mx-auto text-gray-600" />
                <p className="text-xs text-gray-500 mt-2">Read case study</p>
              </div>
               <div className="text-center">
                <AlignLogo className="h-8 mx-auto text-gray-600" />
                <p className="text-xs text-gray-500 mt-2">Watch testimonial</p>
              </div>
              <div className="text-center">
                <AdobeLogo className="h-8 mx-auto text-gray-600" />
              </div>
              <div className="text-center">
                <RollsRoyceLogo className="h-8 mx-auto text-gray-600" />
              </div>
              <div className="text-center">
                <MotorolaLogo className="h-8 mx-auto text-gray-600" />
              </div>
              <div className="text-center">
                <JohnsonAndJohnsonLogo className="h-8 mx-auto text-gray-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientLogos;