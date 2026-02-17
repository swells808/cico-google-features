import React from 'react';

const CTASection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-[2.5rem] p-10 sm:p-16 text-center shadow-sm border border-green-100">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                    Ready to start tracking smarter?
                    <br className="hidden sm:block" />
                    Get started with CICO Timeclock today.
                </h2>
                <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
                    Join thousands of businesses streamlining their workforce management. No credit card required for the trial.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="px-8 py-4 bg-cico-green text-white text-lg font-bold rounded-xl shadow-lg hover:bg-cico-darkGreen transition-colors">
                        Start Free Trial
                    </button>
                    <button className="px-8 py-4 bg-cico-blue text-white text-lg font-bold rounded-xl shadow-lg hover:bg-cico-darkBlue transition-colors">
                        Schedule a Demo
                    </button>
                </div>
            </div>
        </div>
    </section>
  );
};

export default CTASection;