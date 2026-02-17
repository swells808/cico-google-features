import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left mb-12 lg:mb-0">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.15]">
              Unlocking Efficiency with <span className="text-cico-green block mt-2">Advanced Time Tracking Features</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Explore the tools that make CICO Timeclock the smartest choice for managing your workforce. Seamlessly integrate attendance, projects, and payroll.
            </p>
            <div className="mt-8 sm:mt-10 flex justify-center lg:justify-start">
              <button className="px-8 py-4 bg-cico-green text-white text-lg font-bold rounded-xl shadow-lg hover:bg-cico-darkGreen hover:shadow-xl transition-all transform hover:-translate-y-1">
                Start Free Trial
              </button>
            </div>
          </div>

          {/* Image Content (Phones Mockup) */}
          <div className="lg:col-span-6 relative">
             {/* Abstract blobs background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-green-50 to-blue-50 rounded-full blur-3xl -z-10 opacity-60"></div>
            
            <div className="relative flex justify-center lg:justify-end items-center">
              {/* Main Phone Image Mockup - using a placeholder that looks like an app */}
              <img 
                src="https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=800&auto=format&fit=crop" 
                alt="Mobile App Interface" 
                className="relative z-10 w-full max-w-md lg:max-w-lg rounded-[2.5rem] shadow-2xl border-8 border-white ring-1 ring-gray-900/5 transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500"
              />
               {/* Secondary overlapping element for depth */}
               <div className="absolute -bottom-10 -left-10 z-20 hidden sm:block">
                  <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce delay-700 duration-[3000ms]">
                    <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-cico-green">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900">Clocked In</p>
                            <p className="text-xs text-gray-500">08:59 AM - On Time</p>
                        </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;