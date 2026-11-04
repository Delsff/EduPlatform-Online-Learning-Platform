import { useState } from 'react';
import { AboutHeader } from './AboutHeader';
import { AboutMain } from './AboutMain';

export const AboutBooks = () => {
  const [activeTab, setActiveTab] = useState('book');

  return (
    <div className='w-full min-h-screen bg-white'>
      <AboutHeader activeTab={activeTab} onTabChange={setActiveTab} />
      <AboutMain activeTab={activeTab} />
    </div>
  );
};
