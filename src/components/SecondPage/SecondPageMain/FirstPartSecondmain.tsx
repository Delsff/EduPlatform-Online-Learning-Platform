import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ease, Item, press } from '../../RevealAnimation';

export const readingList = [
  { img: 'Group4.png', alt: 'Featured article: getting started with product design' },
  { img: 'Group5.png', alt: 'Featured article: how to learn a language faster' },
  { img: 'Group6.png', alt: 'Featured article: building habits that stick' },
  { img: 'Group7.png', alt: 'Featured article: a beginner guide to web development' },
];

export type Post = {
  id: number;
  img: string;
  title: string;
  author: string;
  excerpt: string;
  full: string;
  views: string;
};

export type Category = 'Design' | 'Cloud' | 'Marketing' | 'Business';

export type Article = {
  id: number;
  img: string;
  category: Category;
  duration: string;
  title: string;
  text: string;
  author: string;
  price: number;
  oldPrice: number;
};

const imgPath = (name: string) => `/imgSecondpage/${name}`;

const EyeIcon = () => (
  <svg
    viewBox='0 0 24 24'
    className='h-5 w-5'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.8'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' />
    <circle cx='12' cy='12' r='3' />
  </svg>
);

export const SectionHeader = ({
  title,
  action,
}: {
  title: string;
  action?: { label: string; onClick: () => void; expanded: boolean };
}) => (
  <Item className='flex items-center justify-between py-6 sm:py-8'>
    <h2 className='font-[Poppins] text-[24px] font-bold text-[#2F327D] sm:text-[30px]'>{title}</h2>
    {action && (
      <button
        type='button'
        onClick={action.onClick}
        aria-expanded={action.expanded}
        className='cursor-pointer text-[16px] font-medium text-[#49BBBD] transition-colors duration-200 hover:text-[#38999A] sm:text-[20px]'
      >
        {action.label}
      </button>
    )}
  </Item>
);

export const RelatedCard = ({ post }: { post: Post }) => {
  const [open, setOpen] = useState(false);

  return (
    <Item
      as='article'
      variant='up'
      {...press.card}
      className='group flex w-full max-w-[640px] flex-col justify-between self-start rounded-xl bg-white p-5 shadow-md transition-shadow duration-300 hover:shadow-xl sm:p-6'
    >
      <div className='flex flex-col items-center text-center sm:items-start sm:text-left'>
        <div className='mb-4 w-full overflow-hidden rounded-lg'>
          <img
            src={imgPath(post.img)}
            alt=''
            loading='lazy'
            className='h-auto w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]'
          />
        </div>
        <h3 className='mb-3 font-[Poppins] text-[18px] leading-snug font-semibold text-[#2F327D] sm:text-[22px] lg:text-[24px]'>
          {post.title}
        </h3>
        <div className='my-2 flex items-center gap-3'>
          <img src={imgPath('Group1.png')} alt='' className='h-8 w-8 rounded-full' />
          <span className='font-[Poppins] text-[15px] font-medium text-[#252641]'>
            {post.author}
          </span>
        </div>
        <p className='mt-2 font-[Poppins] text-[14px] leading-relaxed text-[#696984] sm:text-[16px]'>
          {post.excerpt}
        </p>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key='full-text'
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: 'auto',
                opacity: 1,
                transition: {
                  height: { duration: 0.38, ease },
                  opacity: { duration: 0.28, delay: 0.08, ease },
                },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: {
                  height: { duration: 0.3, ease },
                  opacity: { duration: 0.16, ease },
                },
              }}
              className='overflow-hidden'
            >
              <p className='pt-3 font-[Poppins] text-[14px] leading-relaxed text-[#696984] sm:text-[16px]'>
                {post.full}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className='mt-6 flex w-full items-center justify-between border-t border-gray-100 pt-4'>
        <button
          type='button'
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className='cursor-pointer text-[15px] font-medium text-[#696984] underline transition-colors duration-200 hover:text-[#49BBBD] sm:text-[16px]'
        >
          {open ? 'Show less' : 'Read more'}
        </button>
        <div className='flex items-center gap-2 font-[Poppins] text-[14px] text-[#696984] sm:text-[16px]'>
          <EyeIcon />
          <span>{post.views}</span>
        </div>
      </div>
    </Item>
  );
};

export const ArticleCard = ({ a }: { a: Article }) => {
  return (
    <Item
      as='article'
      variant='up'
      {...press.card}
      className='group flex h-full w-full max-w-[340px] flex-col justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-md transition-shadow duration-300 hover:shadow-xl sm:p-5'
    >
      <div className='flex w-full flex-col'>
        <div className='h-[180px] w-full overflow-hidden rounded-lg'>
          <img
            src={imgPath(a.img)}
            alt=''
            loading='lazy'
            className='h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]'
          />
        </div>
        <div className='mt-4 flex w-full justify-between px-1'>
          <span className='font-[Poppins] text-[14px] font-semibold text-[#696984]'>
            {a.category}
          </span>
          <span className='font-[Poppins] text-[14px] font-semibold text-[#696984]'>
            {a.duration}
          </span>
        </div>
        <h3 className='mt-3 font-[Poppins] text-[18px] leading-snug font-semibold text-[#2F327D] transition-colors duration-200 group-hover:text-[#49BBBD] sm:text-[20px]'>
          {a.title}
        </h3>
        <p className='mt-2 font-[Poppins] text-[14px] leading-relaxed text-[#696984]'>{a.text}</p>
      </div>
      <div className='mt-6 flex w-full items-center justify-between border-t border-gray-100 pt-4'>
        <div className='flex items-center gap-2'>
          <img src={imgPath('Group1.png')} alt='' className='h-8 w-8 rounded-full' />
          <span className='font-[Poppins] text-[14px] font-semibold text-[#2F327D]'>
            {a.author}
          </span>
        </div>
        <div className='flex items-center gap-2 font-[Poppins]'>
          <span className='text-[14px] text-gray-400 line-through'>${a.oldPrice}</span>
          <span className='text-[18px] font-extrabold text-[#49BBBD] sm:text-[20px]'>
            ${a.price}
          </span>
        </div>
      </div>
    </Item>
  );
};
