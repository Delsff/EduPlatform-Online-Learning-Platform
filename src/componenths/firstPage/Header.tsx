import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useToggleWindow } from '../../store/Window';
import { Stagger, Item, FloatingImage, press } from '../RevealAnimation';
import { Navbar } from '../Navbar/Navbar';

export const Header = () => {
  const { openWindow } = useToggleWindow();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <header
      style={{ backgroundImage: 'url(/imgHeader/header-bg.png)' }}
      className='min-h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat'
    >
      <Navbar />
      <div className='mx-auto flex max-w-[1465px] flex-col items-center gap-10 px-6 pt-16 lg:flex-row lg:px-10 lg:pt-[120px]'>
        <Stagger
          trigger='load'
          stagger={0.15}
          delay={0.1}
          className='max-w-[681px] flex-1 text-left'
        >
          <Item
            as='h1'
            variant='left'
            className='text-[36px] leading-tight font-bold text-white sm:text-[44px] lg:text-[50px]'
          >
            <span className='text-yellow-600'>Studying</span> Online is now{' '}
            <br className='hidden sm:block' />
            much easier
          </Item>
          <Item
            as='p'
            variant='left'
            className='mt-8 font-[Nunito_Sans] text-[18px] leading-relaxed font-normal text-white lg:text-[24px]'
          >
            TOTC is an interesting platform that will teach you in more an interactive way
          </Item>
          <Item className='mt-12 flex flex-wrap items-center gap-6'>
            <motion.button
              type='button'
              {...press.button}
              onClick={() => openWindow('registr')}
              className='h-[50px] w-[150px] cursor-pointer rounded-full bg-white/30 font-[Poppins] text-base font-semibold text-white transition-colors hover:bg-[#3d9da0]'
            >
              Join For Free
            </motion.button>
            <div className='flex items-center gap-5'>
              <motion.button
                type='button'
                aria-label='Watch how it works'
                {...press.icon}
                className='flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white transition-colors hover:bg-[#3d9da0]'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='#3B82F6'
                  viewBox='0 0 24 24'
                  className='h-8 w-8'
                  aria-hidden='true'
                >
                  <path d='M8 5v14l11-7z' />
                </svg>
              </motion.button>
              <span className='font-[Poppins] text-[18px] font-normal text-white lg:text-[20px]'>
                Watch how it works
              </span>
            </div>
          </Item>
        </Stagger>
        <div className='relative hidden min-h-[400px] w-full flex-1 sm:block lg:min-h-[600px]'>
          <FloatingImage
            src='/imgHeader/girl.png'
            alt='Student'
            delay={0.2}
            fromX={24}
            className='absolute right-[5%] bottom-0 max-h-[500px] lg:max-h-[700px]'
          />
          <FloatingImage
            src='/imgHeader/Group1.png'
            delay={0.4}
            className='absolute top-0 right-0 max-w-[120px] lg:max-w-40'
          />
          <FloatingImage
            src='/imgHeader/Group2.png'
            alt='Congrats'
            delay={0.5}
            fromY={24}
            className='absolute top-0 left-[2%] h-16 lg:h-22'
          />
          <FloatingImage
            src='/imgHeader/Group3.png'
            delay={0.55}
            className='absolute top-[55%] left-[35%] h-28 lg:h-43'
          />
          <FloatingImage
            src='/imgHeader/Group4.png'
            delay={0.45}
            fromY={24}
            className='absolute top-[28%] right-[3%] h-16 lg:h-26'
          />
        </div>
      </div>
    </header>
  );
};
