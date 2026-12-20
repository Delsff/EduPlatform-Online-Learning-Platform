import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Appear, Stagger, Item } from '../RevealAnimation';
import { useToggleWindow } from '../../store/Window';
import { ComingSoonModal } from '../Modal/ComingSoonModal';

export const CareersMain = () => {
  const [openAccordionIndex, setOpenAccordionIndex] = useState<number | null>(3);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const { openWindow } = useToggleWindow();
  const [soonOpen, setSoonOpen] = useState(false);
  const [platform, setPlatform] = useState<'Android' | 'iOS'>('Android');
  const showSoon = (p: 'Android' | 'iOS') => {
    setPlatform(p);
    setSoonOpen(true);
  };
  const scrollTestimonials = (direction: 'left' | 'right') => {
    if (testimonialsRef.current) {
      const scrollAmount = testimonialsRef.current.clientWidth;
      testimonialsRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const lessons = [
    {
      id: 0,
      title: 'Introduction to Modern Web Development & UI/UX',
      description:
        'Get a comprehensive overview of the modern web ecosystem and fundamental UI/UX design principles. Learn how to bridge the gap between creative design and technical implementation to craft intuitive, accessible, and engaging digital experiences.',
    },
    {
      id: 1,
      title: 'Advanced State Management in React Applications',
      description:
        'Master complex data flows and predictable state patterns in large-scale React apps. Explore advanced hooks, Context API optimization, external state libraries, and strategies for handling asynchronous server state efficiently.',
    },
    {
      id: 2,
      title: 'Building Scalable Architecture with TypeScript',
      description:
        'Leverage the power of static typing to build robust, maintainable, and error-free codebases. Dive deep into advanced TypeScript types, generics, design patterns, and architectural best practices for enterprise JavaScript applications.',
    },
    {
      id: 3,
      title: 'Mastering Component Styling and Animations with Tailwind CSS',
      description:
        'Learn how to create fluid, production-ready interfaces using modern utility-first CSS frameworks. Discover best practices for structuring responsive layouts, optimizing bundle sizes, and building reusable design systems for enterprise-grade web applications.',
    },
    {
      id: 4,
      title: 'Deployment, Performance Optimization, and Best Practices',
      description:
        'Ensure your web applications are blazing fast, secure, and production-ready. Learn core optimization techniques, code splitting, asset caching, SEO strategies, and automated CI/CD deployment pipelines for modern cloud platforms.',
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Bulkin Simons',
      role: 'Frontend Developer',
      text: 'TOTC completely changed my career path. The structured curriculum and hands-on mentoring gave me the confidence to land my first developer job.',
    },
    {
      id: 2,
      name: 'Sarah Jenkins',
      role: 'UI/UX Designer',
      text: 'The interactive coaching lessons are top-notch. I loved how practical the tasks were and how supportive the community and teachers are.',
    },
    {
      id: 3,
      name: 'Alex Rivera',
      role: 'Fullstack Student',
      text: 'An incredible platform for remote learning! The flexibility allowed me to study at my own pace while mastering advanced technologies.',
    },
    {
      id: 4,
      name: 'Elena Rostova',
      role: 'Mobile Developer',
      text: 'The Swift UI and React modules helped me transition smoothly into professional app development. Highly recommended to everyone!',
    },
    {
      id: 5,
      name: 'Marcus Chen',
      role: 'Software Engineer',
      text: 'The depth of the system architecture and TypeScript modules is unmatched. It gave me the exact tools I needed to level up at my current job.',
    },
    {
      id: 6,
      name: 'Jessica Taylor',
      role: 'Product Manager',
      text: 'Even coming from a non-technical background, the intro courses made complex concepts easy to grasp. It completely bridged the gap for me.',
    },
    {
      id: 7,
      name: 'Liam O’Connor',
      role: 'Backend Developer',
      text: 'Fantastic focus on best practices, performance optimization, and scalable code. The code reviews from mentors were extremely insightful.',
    },
    {
      id: 8,
      name: 'Aisha Patel',
      role: 'Junior Web Developer',
      text: 'The project-based approach means you build a real portfolio while learning. It made all the difference during my technical interviews.',
    },
  ];

  return (
    <div className='w-full overflow-hidden'>
      <Appear
        variant='up'
        className='w-[92%] sm:w-full max-w-[1400px] h-auto bg-[#252641] rounded-xl mx-auto mt-12 sm:mt-24 lg:mt-30 flex flex-col items-center py-8 sm:py-12 px-4 sm:px-8 shadow-xl'
      >
        <p className='text-[#FFFFFF] text-[20px] sm:text-[32px] lg:text-[40px] text-center font-medium leading-tight px-2'>
          Online coaching lessons for remote learning.
        </p>
        <p className='text-[#FFFFFF] font-normal text-[14px] sm:text-[18px] lg:text-[22px] text-center pt-4 sm:pt-6 max-w-[1000px] leading-relaxed px-2'>
          Accelerate your tech career with expert-led courses, real-world projects, and personalized
          mentorship designed for your success.
        </p>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => openWindow('registr')}
          className='mt-6 sm:mt-8 w-full sm:w-[236px] h-[50px] sm:h-[60px] text-white bg-[#49BBBD] font-[Poppins] cursor-pointer text-[16px] sm:text-[18px] rounded-full hover:bg-[#38999A] transition shadow-md'
        >
          Start learning now
        </motion.button>
      </Appear>
      <div className='w-full max-w-[1440px] h-auto mx-auto px-4 sm:px-6 lg:px-10'>
        <Appear variant='fade'>
          <h1 className='mt-12 sm:mt-16 text-[20px] sm:text-[30px] lg:text-[36px] text-[#2D3436] font-[Poppins] flex justify-center text-center font-semibold px-2'>
            Comprehensive Curriculum Tailored For You
          </h1>
        </Appear>

        <Stagger className='flex flex-col gap-4 sm:gap-5 pt-8 lg:pt-12' stagger={0.08}>
          {lessons.map((lesson, index) => {
            const isOpen = openAccordionIndex === index;

            return (
              <Item key={lesson.id} variant='up'>
                <div
                  onClick={() => setOpenAccordionIndex(isOpen ? null : index)}
                  className='flex items-start justify-between gap-3 sm:gap-6 cursor-pointer select-none group'
                >
                  <div className='flex-1'>
                    <div className='flex items-center gap-3 sm:gap-5'>
                      <div className='w-4 h-4 sm:w-5 sm:h-5 bg-[#55EFC4] rounded-full shrink-0' />
                      <p className='text-[14px] sm:text-[18px] font-medium group-hover:text-[#49BBBD] transition-colors leading-snug'>
                        {lesson.title}
                      </p>
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key='content'
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className='overflow-hidden'
                        >
                          <p className='text-[13px] sm:text-[16px] text-[#5B5B5B] mt-3 pl-7 sm:pl-10 leading-relaxed pb-1'>
                            {lesson.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <motion.svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='w-5 h-5 sm:w-6 sm:h-6 text-[#5B5B5B] shrink-0'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                    strokeWidth={2}
                    animate={{ rotate: isOpen ? 0 : 180 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
                  </motion.svg>
                </div>

                {index < lessons.length - 1 && <hr className='mt-4 sm:mt-5 border-gray-200' />}
              </Item>
            );
          })}
        </Stagger>
      </div>
      <div className='w-full bg-[#bddaf9] h-auto py-12 sm:py-20 mt-14 sm:mt-20 overflow-hidden'>
        <Appear variant='up' as='div'>
          <h1 className='text-[20px] sm:text-[30px] lg:text-[36px] text-[#2D3436] font-[Poppins] font-bold px-4 sm:px-10 pb-6 sm:pb-14 text-center sm:text-left'>
            What our students have to say
          </h1>
        </Appear>
        <div className='relative w-full max-w-[1500px] mx-auto px-4 sm:px-12'>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => scrollTestimonials('left')}
            className='flex absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-12 sm:h-12 bg-[#49BBBD] rounded-full items-center justify-center cursor-pointer hover:bg-[#38999A] transition-all shadow-md'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='w-4 h-4 sm:w-6 sm:h-6 text-white rotate-90'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
              strokeWidth={2}
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
            </svg>
          </motion.button>
          <div
            ref={testimonialsRef}
            className='w-full h-auto flex flex-nowrap justify-start gap-4 sm:gap-5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-2 sm:px-4 pb-4 snap-x snap-mandatory scroll-smooth'
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.15)' }}
                className='snap-center shrink-0 w-[calc(100%-16px)] sm:w-[300px] lg:w-[354px] h-auto min-h-[340px] sm:min-h-[395px] rounded-xl bg-white flex flex-col justify-between p-5 sm:p-6 shadow-md transition-shadow'
              >
                <div>
                  <img
                    src={'/imgThreePage/girl.png'}
                    alt={t.name}
                    className='w-[75px] h-[75px] sm:w-[100px] sm:h-[100px] mx-auto object-cover rounded-full'
                  />
                  <p className='text-center text-[#2D3436] text-[17px] sm:text-[22px] font-bold mt-3 sm:mt-4'>
                    {t.name}
                  </p>
                  <p className='text-center text-[#49BBBD] text-[12px] sm:text-[14px] font-medium'>
                    {t.role}
                  </p>
                </div>
                <p className='text-center text-[#2D3436] text-[13px] sm:text-[16px] leading-relaxed pt-2'>
                  "{t.text}"
                </p>
              </motion.div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => scrollTestimonials('right')}
            className='flex absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-12 sm:h-12 bg-[#49BBBD] rounded-full items-center justify-center cursor-pointer hover:bg-[#38999A] transition-all shadow-md'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='w-4 h-4 sm:w-6 sm:h-6 text-white -rotate-90'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
              strokeWidth={2}
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
            </svg>
          </motion.button>
        </div>
        <ComingSoonModal open={soonOpen} onClose={() => setSoonOpen(false)} platform={platform} />
        <Appear
          variant='up'
          className='w-[92%] sm:w-full max-w-[1400px] h-auto bg-[#252641] rounded-3xl mx-auto mt-10 sm:mt-16 flex flex-col sm:flex-row justify-between items-center px-5 sm:px-10 py-8 sm:py-10 gap-6 shadow-xl'
        >
          <p className='text-[18px] sm:text-[28px] lg:text-[36px] font-bold text-white text-center sm:text-left leading-snug'>
            APP is available for free
          </p>
          <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto'>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => showSoon('Android')}
              className='w-full sm:w-[200px] lg:w-[254px] h-12 sm:h-[63px] flex items-center gap-2 bg-[#2196F3] text-white px-5 py-3 rounded-full font-medium hover:opacity-90 transition justify-center cursor-pointer'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                className='w-5 h-5 shrink-0'
                fill='currentColor'
              >
                <path d='M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993.9993.4482.9993.9993-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993.9993.4482.9993.9993-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0989L4.841 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3435-4.1021-2.6892-7.5743-6.1185-9.4396' />
              </svg>
              <span className='text-[14px] sm:text-[16px]'>Android APP</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => showSoon('iOS')}
              className='w-full sm:w-[200px] lg:w-[254px] h-12 sm:h-[63px] flex items-center gap-2 bg-[#49BBBD] text-white px-5 py-3 rounded-full font-medium hover:opacity-90 transition justify-center cursor-pointer'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                className='w-5 h-5 shrink-0'
                fill='currentColor'
              >
                <path d='M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8.94-.19 1.83-.87 3.09-.78 1.53.12 2.65.65 3.36 1.69-2.65 1.58-2.1 5.13.19 6.09-.55 1.24-1.28 2.47-2.35 3.63l-.01.01M12.03 7.25c-.15-2.23 1.66-4.09 3.74-4.25.29 2.5-2.27 4.36-3.74 4.25' />
              </svg>
              <span className='text-[14px] sm:text-[16px]'>IOS APP</span>
            </motion.button>
          </div>
        </Appear>
      </div>
      <div className='w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-20'>
        <div className='flex flex-col lg:flex-row justify-center items-stretch gap-6 lg:gap-8'>
          <Appear
            variant='up'
            className='w-full lg:w-1/2 shadow-lg flex flex-col justify-between rounded-xl bg-white overflow-hidden p-6 sm:p-8'
          >
            <div>
              <img
                src='/imgSecondpage/Group10.png'
                alt='Become a Teacher'
                className='w-full h-auto object-contain max-h-[200px] sm:max-h-[220px] mx-auto mb-4'
              />
              <p className='text-[18px] sm:text-[24px] text-[#252641] font-[Poppins] font-bold'>
                Become a Teacher
              </p>
              <p className='text-[14px] sm:text-[18px] font-[Poppins] text-[#696984] mt-3 leading-relaxed'>
                Share your knowledge with thousands of ambitious students worldwide. Join our elite
                community of educators and shape the future of digital learning.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openWindow('registr')}
              className='mt-6 sm:mt-8 ml-auto w-full sm:w-[236px] h-12 sm:h-[60px] text-white bg-[#49BBBD] font-[Poppins] cursor-pointer text-[15px] sm:text-[18px] rounded-lg hover:bg-[#38999A] transition shadow-md'
            >
              Apply as Teacher
            </motion.button>
          </Appear>
          <Appear
            variant='up'
            className='w-full lg:w-1/2 shadow-lg flex flex-col justify-between rounded-xl bg-white overflow-hidden p-6 sm:p-8'
          >
            <div>
              <img
                src='/imgThreePage/creator.jpg'
                alt='Become a Course Creator'
                className='w-full h-auto object-contain max-h-[200px] sm:max-h-[220px] mx-auto mb-4'
              />
              <p className='text-[18px] sm:text-[24px] text-[#252641] font-[Poppins] font-bold'>
                Become a Course Creator
              </p>
              <p className='text-[14px] sm:text-[18px] font-[Poppins] text-[#696984] mt-3 leading-relaxed'>
                Design and publish comprehensive professional courses on our cutting-edge platform
                with dedicated analytics, monetization tools, and global reach.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openWindow('registr')}
              className='mt-6 sm:mt-8 ml-auto w-full sm:w-[236px] h-12 sm:h-[60px] text-white bg-[#49BBBD] font-[Poppins] cursor-pointer text-[15px] sm:text-[18px] rounded-lg hover:bg-[#38999A] transition shadow-md'
            >
              Apply as Creator
            </motion.button>
          </Appear>
        </div>
      </div>
    </div>
  );
};
