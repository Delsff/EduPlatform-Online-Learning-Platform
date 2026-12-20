import { motion } from 'motion/react';
import { Appear, Stagger, Item, press } from '../RevealAnimation';
import { Navbar } from '../Navbar/Navbar';
import { useToggleWindow } from '../../store/Window';

export const SecondHeader = () => {
  const { openWindow } = useToggleWindow();

  return (
    <header className='relative z-50 mx-auto h-auto w-full max-w-[1440px] bg-white px-4 py-4 sm:px-6 lg:px-8'>
      <Navbar variant='light' />
      <Appear
        variant='up'
        trigger='load'
        className='mt-6 h-auto w-full overflow-hidden rounded-2xl bg-[#bfd7f0] lg:mt-12'
      >
        <div className='flex flex-col-reverse items-center justify-between gap-8 p-6 sm:p-12 lg:flex-row lg:p-16'>
          <Stagger
            trigger='load'
            stagger={0.12}
            delay={0.2}
            className='flex w-full max-w-[650px] flex-col items-center gap-4 text-center lg:items-start lg:text-left'
          >
            <Item as='p' className='font-[Poppins] text-[16px] text-[#2F327D] sm:text-[20px]'>
              By TOTC Team in <span className='font-semibold text-[#49BBBD]'>Inspiration</span>
              <span className='mx-2 text-[#696984]'>·</span>
              <span className='text-[#696984]'>6 min read</span>
            </Item>
            <Item
              as='h1'
              className='font-[Poppins] text-[28px] leading-tight font-semibold text-[#2F327D] sm:text-[36px] lg:text-[44px]'
            >
              Why SwiftUI Should Be on the Radar of Every Mobile Developer
            </Item>
            <Item
              as='p'
              className='font-[Poppins] text-[16px] leading-relaxed text-[#696984] sm:text-[20px] lg:text-[22px]'
            >
              SwiftUI lets you build apps for iPhone, iPad and Mac from a single codebase, with less
              code and instant previews. Learn what makes it different, how it compares with UIKit,
              and how to start building real interfaces today.
            </Item>
            <Item className='w-full sm:w-auto'>
              <motion.button
                type='button'
                {...press.button}
                onClick={() => openWindow('registr')}
                className='mt-4 h-[60px] w-full cursor-pointer rounded-full bg-[#49BBBD] font-[Poppins] text-[18px] text-white shadow-md transition-colors hover:bg-[#38999A] sm:w-[236px]'
              >
                Start learning now
              </motion.button>
            </Item>
          </Stagger>
          <Appear
            variant='right'
            trigger='load'
            delay={0.3}
            className='flex w-full justify-center lg:w-1/2'
          >
            <img
              src='/imgSecondpage/Group3.png'
              alt='Illustration of a developer working on a mobile app'
              className='h-auto w-full max-w-[450px] object-contain'
            />
          </Appear>
        </div>
      </Appear>
    </header>
  );
};
