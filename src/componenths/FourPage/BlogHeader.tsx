import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Navbar } from '../Navbar/Navbar';
import { Appear } from '../RevealAnimation';

export const BlogHeader = () => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <header className='relative w-full bg-white'>
      <div className='relative  z-50 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8'>
        <Navbar variant='light' />
      </div>
      <Appear
        variant='up'
        trigger='load'
        delay={0.2}
        className='pointer-events-none relative z-0 mt-6 w-full'
      >
        <div ref={bannerRef} className='overflow-hidden'>
          <motion.img
            src='/imgBlog/BlogNav.png'
            alt='Blog banner'
            style={reduce ? undefined : { y, scale: 1.08 }}
            className='block h-auto w-full object-cover'
          />
        </div>
      </Appear>
    </header>
  );
};
