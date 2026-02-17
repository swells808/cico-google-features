import React from 'react';
import FeatureCard from './FeatureCard';
import { ScanFace, ListTodo, Wallet } from 'lucide-react';

const FeatureSection: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Feature 1: Smart Clock-In */}
        <FeatureCard 
          headline="Smart Clock-In with Facial Recognition"
          description="Clock in with a smile. Eliminate buddy punching and ensure accurate attendance with secure, touchless facial recognition technology. Get precise records, every time, reducing payroll errors significantly."
          imageSrc="https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800"
          icon={ScanFace}
          imageOnRight={false}
        />

        {/* Feature 2: Project Management */}
        <FeatureCard 
          headline="Project & Task Management"
          description="Track every minute, on every project. Assign time to specific tasks and monitor progress in real-time for precise billing and resource allocation. Keep your team aligned and productivity high."
          imageSrc="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
          icon={ListTodo}
          imageOnRight={false}
        />

        {/* Feature 3: Payroll Integrations */}
        <FeatureCard 
          headline="Seamless Payroll Integrations"
          description="Connect with your favorite accounting software like QuickBooks and Xero for automated, error-free payroll processing. Save hours every pay period by eliminating manual data entry."
          imageSrc="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
          icon={Wallet}
          imageOnRight={true}
          extraContent={
            <div className="flex flex-wrap gap-4 mt-6 items-center justify-center lg:justify-start opacity-70">
                <span className="font-bold text-gray-500 text-xl flex items-center gap-1">
                   <div className="w-6 h-6 bg-green-500 rounded-full"></div> QuickBooks
                </span>
                <span className="font-bold text-blue-400 text-xl flex items-center gap-1">
                    <div className="w-6 h-6 bg-blue-400 rounded-full"></div> Xero
                </span>
            </div>
          }
        />

      </div>
    </section>
  );
};

export default FeatureSection;