import { Stagger, Item, press } from '../RevealAnimation';
import { motion } from 'motion/react';
import { useRef, useState } from 'react';

type Row = {
  icon: string;
  title: string;
  description: string;
  books: string[];
  detail: string;
  last?: boolean;
};

const img = (name: string) => `/imgMainSecond/${name}.png`;
const books = ['Book', 'Book2', 'Book3', 'Book4', 'Book5', 'Book6', 'Book7'].map(img);
const booksAlt = ['Book', 'Book2', 'Book3', 'Book4', 'Book5', 'Book6', 'Book7'].map(img);

const rows: Row[] = [
  {
    icon: img('android-color-palette'),
    title: 'Design & Creative Skills',
    description:
      'Learn graphic design, illustration, UI/UX and creative thinking from working professionals. Every course includes practical projects, so you finish with real portfolio pieces instead of only theory.',
    books,
    detail: img('Detail'),
  },
  {
    icon: img('android-globe'),
    title: 'Languages & Culture',
    description:
      'Master English, Spanish, German and more with interactive lessons, live speaking practice and cultural insights. Courses are built for every level, from complete beginner to confident speaker.',
    books: booksAlt,
    detail: img('Untitled'),
  },
  {
    icon: img('android-globe'),
    title: 'Science & Technology',
    description:
      'Build a strong foundation in programming, data analysis, mathematics and modern science. Short video lessons, quizzes and mentor feedback help you keep progress steady and measurable.',
    books: booksAlt,
    detail: img('Detail2'),
    last: true,
  },
];

const CourseRow = ({ icon, title, description, books, detail, last }: Row) => {
  const [expanded, setExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'left' ? -280 : 280;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <Stagger
      stagger={0.08}
      delay={0.1}
      amount={0.15}
      className={`mx-auto min-w-0 max-w-[1520px] ${last ? 'mb-6' : 'mb-12'}`}
    >
      <Item
        variant='up'
        className='flex w-full flex-row items-center justify-between gap-4 border-b border-gray-100 py-5'
      >
        <div className='flex items-center gap-2.5'>
          <img src={icon} alt='' className='h-[30px] w-[30px] shrink-0 object-contain' />
          <h2 className='font-[Roboto] text-lg font-semibold text-[#2F327D] md:text-2xl'>
            {title}
          </h2>
        </div>
        <div className='flex items-center gap-3 md:gap-6'>
          <motion.button
            type='button'
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            whileTap={{ scale: 0.95 }}
            className='cursor-pointer whitespace-nowrap font-[Roboto] text-sm font-medium text-[#00BCD4] transition-colors hover:text-blue-400 md:text-base'
          >
            {expanded ? 'SHOW LESS' : 'SEE ALL'}
          </motion.button>
          {!expanded && (
            <div className='hidden items-center gap-2 sm:flex'>
              <motion.button
                type='button'
                onClick={() => scrollByAmount('left')}
                aria-label='Scroll left'
                {...press.icon}
                className='flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/80 shadow-sm md:h-10 md:w-10'
              >
                ←
              </motion.button>
              <motion.button
                type='button'
                onClick={() => scrollByAmount('right')}
                aria-label='Scroll right'
                {...press.icon}
                className='flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/80 shadow-sm md:h-10 md:w-10'
              >
                →
              </motion.button>
            </div>
          )}
        </div>
      </Item>
      <Item
        as='p'
        variant='up'
        className='max-w-3xl px-4 pt-4 font-[Roboto] text-sm text-[#696984] md:px-6 md:text-base'
      >
        {description}
      </Item>
      <div className='relative flex w-full min-w-0 flex-col items-center gap-6 p-4 md:p-6 lg:flex-row lg:items-start'>
        <motion.div
          ref={scrollRef}
          layout
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`flex w-full min-w-0 flex-1 gap-3 md:gap-4 ${
            expanded
              ? 'flex-wrap justify-center'
              : 'flex-nowrap overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          }`}
        >
          {books.map((src, i) => (
            <Item
              key={`${src}-${i}`}
              as='img'
              variant='up'
              layout='position'
              whileHover={{ y: -8, scale: 1.03 }}
              src={src}
              alt={`${title}: course ${i + 1}`}
              loading='lazy'
              className='h-36 shrink-0 snap-start cursor-pointer object-contain sm:h-48 md:h-64 lg:h-80'
            />
          ))}
        </motion.div>
        <Item variant='right' className='flex w-full shrink-0 justify-center lg:w-auto'>
          <img
            src={detail}
            alt=''
            className='h-28 shrink-0 object-contain sm:h-48 md:h-60 lg:mt-[30px] lg:h-70'
          />
        </Item>
        <img
          src={img('Rectangle3')}
          alt=''
          aria-hidden='true'
          className='absolute bottom-5 left-5 -z-10 w-[150px] object-cover opacity-40 md:w-[300px] lg:opacity-100'
        />
      </div>
    </Stagger>
  );
};

export const SecondMain: React.FC = () => (
  <section
    style={{ backgroundImage: 'url(/imgMainSecond/Rectangle12.png)' }}
    className='mx-auto mt-12 w-full overflow-hidden rounded-br-lg bg-cover bg-center bg-no-repeat px-4 py-8 lg:px-8'
  >
    <Stagger
      stagger={0.1}
      delay={0.05}
      amount={0.3}
      className='mx-auto mb-8 flex max-w-[1520px] flex-col gap-2.5 text-left'
    >
      <Item
        as='h1'
        variant='up'
        className='font-[Roboto] text-2xl font-bold text-[#2F327D] md:text-4xl'
      >
        Explore Courses
      </Item>
      <Item
        as='p'
        variant='up'
        className='max-w-3xl font-[Roboto] text-sm font-medium text-[#696984] md:text-xl'
      >
        Choose from hundreds of lessons across design, languages and technology. Learn at your own
        pace with expert mentors, practical projects and progress tracking.
      </Item>
    </Stagger>
    {rows.map((row, i) => (
      <CourseRow key={`${row.title}-${i}`} {...row} />
    ))}
  </section>
);
