import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useToggleWindow } from '../../store/Window';
import { Stagger, Item, FloatingImage, press } from '../RevealAnimation';
import { Navbar } from '../Navbar/Navbar';

export const Header = () => {
  const { openWindow } = useToggleWindow();
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = videoOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setVideoOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  });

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
                onClick={() => setVideoOpen(true)}
                {...press.icon}
                className='relative flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white transition-colors hover:bg-[#3d9da0]'
              >
                <motion.span
                  aria-hidden='true'
                  className='absolute inset-0 rounded-full bg-white'
                  animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                />
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='#3B82F6'
                  viewBox='0 0 24 24'
                  className='relative h-8 w-8'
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
        <div className='relative min-h-[340px] w-full flex-1 sm:min-h-[400px] lg:min-h-[600px]'>
          <FloatingImage
            src='/imgHeader/girl.png'
            alt='Student'
            delay={0.2}
            fromX={24}
            className='absolute right-1/2 bottom-0 max-h-80 translate-x-1/2 sm:right-[5%] sm:max-h-[500px] sm:translate-x-0 lg:max-h-[700px]'
          />
          <FloatingImage
            src='/imgHeader/Group1.png'
            delay={0.4}
            className='absolute top-0 right-0 max-w-[70px] sm:max-w-[120px] lg:max-w-40'
          />
          <FloatingImage
            src='/imgHeader/Group2.png'
            alt='Congrats'
            delay={0.5}
            fromY={24}
            className='absolute top-0 left-[2%] h-10 sm:h-16 lg:h-22'
          />
          <FloatingImage
            src='/imgHeader/Group3.png'
            delay={0.55}
            className='absolute top-[55%] left-[5%] h-16 sm:left-[35%] sm:h-28 lg:h-43'
          />
          <FloatingImage
            src='/imgHeader/Group4.png'
            delay={0.45}
            fromY={24}
            className='absolute top-[28%] right-[3%] h-10 sm:h-16 lg:h-26'
          />
        </div>
      </div>
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            role='dialog'
            aria-modal='true'
            aria-label='How it works video'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setVideoOpen(false)}
            className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm'
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className='relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl'
            >
              <button
                type='button'
                aria-label='Close video'
                onClick={() => setVideoOpen(false)}
                className='absolute top-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-xl text-white transition-colors hover:bg-black/80'
              >
                ✕
              </button>
              <iframe
                className='absolute inset-0 h-full w-full'
                src='https://www.youtube.com/embed/q1gjR-BaXbc?si=J2yKOY557RYX-rkz'
                title='YouTube video player'
                allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
