import { motion } from 'motion/react';
import { Navbar } from '../Navbar/Navbar';
import { Appear, Item, Stagger, press } from '../RevealAnimation';

const initialNavItems = [
  { id: 'about', label: 'About' },
  { id: 'course', label: 'Course' },
  { id: 'notes', label: 'Notes' },
  { id: 'project', label: 'Project' },
  { id: 'podcast', label: 'Podcast' },
  { id: 'book', label: 'Book' },
  { id: 'review', label: 'Review' },
];

interface AboutHeaderProps {
  activeTab: string;
  onTabChange: (id: string) => void;
}

export const AboutHeader = ({ activeTab, onTabChange }: AboutHeaderProps) => {
  return (
    <header className='relative w-full max-w-[1440px] h-auto mx-auto px-4 sm:px-6 lg:px-8 bg-white'>
      <Navbar variant='light' />
      <Appear
        variant='up'
        trigger='load'
        delay={0.1}
        className='relative w-full max-w-[1200px] mx-auto mt-10 px-4'
      >
        <img
          src='/imgAboutus/fon.png'
          alt='background'
          className='w-full h-auto rounded-[20px] object-cover block min-h-[220px]'
        />
        <div className='absolute inset-0 flex items-center justify-center px-4 sm:px-8 md:px-12'>
          <div className='relative w-full flex items-center justify-end'>
            <Appear
              variant='scale'
              trigger='load'
              delay={0.3}
              className='absolute -left-4 sm:-left-8 md:-left-10 lg:-left-12 z-20 w-[120px] h-[120px] sm:w-[200px] sm:h-[200px] md:w-[260px] md:h-[260px] lg:w-[320px] lg:h-80 rounded-full border-4 sm:border-8 border-[#29B6F6] bg-white overflow-hidden shadow-lg shrink-0'
            >
              <img
                src='/imgAboutus/girl1.png'
                alt='girl-one'
                className='w-full h-full object-cover'
              />
            </Appear>
            <Appear
              variant='slideLeft'
              trigger='load'
              delay={0.2}
              className='relative z-10 w-[88%] sm:w-[85%] min-h-36 sm:min-h-60 md:min-h-[280px] rounded-3xl bg-white/90 backdrop-blur-sm shadow-xl p-4 sm:p-8 md:p-10 pl-[70px] sm:pl-[140px] md:pl-[180px] lg:pl-[220px] flex items-center'
            >
              <img
                src='/imgAboutus/about.png'
                alt='about info'
                className='w-full h-auto object-contain'
              />
            </Appear>
          </div>
        </div>
      </Appear>
      <Stagger trigger='load' delay={0.4} stagger={0.08} className='w-full h-auto mt-10 mx-auto'>
        <div className='flex flex-wrap gap-4 sm:gap-5 justify-center'>
          {initialNavItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <Item key={item.id} variant='scale'>
                <motion.button
                  {...press.button}
                  onClick={() => onTabChange(item.id)}
                  className={`w-[130px] sm:w-[153px] h-12 sm:h-[53px] rounded-lg text-[18px] sm:text-[20px] font-[Poppins] cursor-pointer transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#49BBBD] text-white shadow-md'
                      : 'bg-[#BBBBBB80] text-[#696969] hover:bg-[#49BBBD] hover:text-white'
                  }`}
                >
                  {item.label}
                </motion.button>
              </Item>
            );
          })}
        </div>
      </Stagger>
    </header>
  );
};
