import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ease, Item, press, smoothSpring, Stagger } from '../../RevealAnimation';
import {
  ArticleCard,
  readingList,
  RelatedCard,
  SectionHeader,
  type Post,
  type Category,
  type Article,
} from './FirstPartSecondmain';

export const relatedPosts: Post[] = [
  {
    id: 1,
    img: 'Rectangle1.png',
    title: 'Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution',
    author: 'Lina',
    excerpt:
      'Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively with Zoom to bring live lessons closer to the classroom.',
    full: 'The new funding will be used to expand the engineering team and add tools for attendance, grading and group work. Teachers get a single dashboard, while students join lessons without extra downloads.',
    views: '251,232',
  },
  {
    id: 2,
    img: 'Group10.png',
    title: 'Why short daily lessons beat long weekend study sessions',
    author: 'Lina',
    excerpt:
      'Learning in 15 to 20 minute blocks helps memory more than a single long session. Here is how to build a routine you can actually keep.',
    full: 'Spaced repetition, small goals and instant feedback keep motivation high. Start with one topic, track your streak, and increase the load only after the habit feels easy.',
    views: '198,540',
  },
  {
    id: 3,
    img: 'download.jpg',
    title: 'How online mentors help students finish courses they start',
    author: 'Max',
    excerpt:
      'Completion rates of online courses stay low without support. A mentor who reviews work and answers questions changes that quickly.',
    full: 'Platforms that pair learners with mentors report far higher completion. Weekly check-ins, clear milestones and honest feedback matter more than the course length itself.',
    views: '143,876',
  },
  {
    id: 4,
    img: 'boy.jpg',
    title: 'Five skills employers look for in remote team members',
    author: 'Sofia',
    excerpt:
      'Remote work rewards clear writing, self-management and reliability. Learn which skills to practise and how to show them in your portfolio.',
    full: 'Besides technical knowledge, hiring managers value async communication, time planning and the habit of documenting decisions. Small public projects are the easiest way to prove them.',
    views: '121,309',
  },
];

const articles: Article[] = [
  {
    id: 1,
    img: 'Rectangle2.png',
    category: 'Cloud',
    duration: '3 Month',
    title: 'AWS Certified Solutions Architect',
    text: 'Design scalable and secure cloud systems and prepare for the official certification exam with hands-on labs.',
    author: 'Lina',
    price: 80,
    oldPrice: 100,
  },
  {
    id: 2,
    img: 'Group86.png',
    category: 'Design',
    duration: '2 Month',
    title: 'UI/UX Design from Scratch',
    text: 'Learn research, wireframing and prototyping in Figma, and finish with a complete case study for your portfolio.',
    author: 'Lina',
    price: 70,
    oldPrice: 95,
  },
  {
    id: 3,
    img: 'Group41.png',
    category: 'Marketing',
    duration: '6 Weeks',
    title: 'Digital Marketing Fundamentals',
    text: 'Master SEO, social media and email campaigns, and learn to measure results with real analytics tools.',
    author: 'Max',
    price: 60,
    oldPrice: 90,
  },
  {
    id: 4,
    img: 'Rectangle43.png',
    category: 'Business',
    duration: '2 Month',
    title: 'Project Management Essentials',
    text: 'Plan, track and deliver projects with Agile and Scrum methods used by modern product teams.',
    author: 'Sofia',
    price: 75,
    oldPrice: 110,
  },
  {
    id: 5,
    img: 'docker.jpg',
    category: 'Cloud',
    duration: '2 Month',
    title: 'Docker and Kubernetes in Practice',
    text: 'Package, deploy and scale applications with containers, from the first Dockerfile to a working cluster.',
    author: 'Max',
    price: 85,
    oldPrice: 120,
  },
  {
    id: 6,
    img: 'software.jpg',
    category: 'Design',
    duration: '5 Weeks',
    title: 'Motion Design for the Web',
    text: 'Create smooth interface animations that improve usability, and learn when movement helps and when it distracts.',
    author: 'Lina',
    price: 55,
    oldPrice: 80,
  },
  {
    id: 7,
    img: 'strategie.jpg',
    category: 'Marketing',
    duration: '4 Weeks',
    title: 'Content Strategy that Converts',
    text: 'Plan a content calendar, write headlines that get clicks and turn readers into loyal customers.',
    author: 'Sofia',
    price: 50,
    oldPrice: 75,
  },
  {
    id: 8,
    img: 'data.jpg',
    category: 'Business',
    duration: '3 Month',
    title: 'Data-Driven Decision Making',
    text: 'Use spreadsheets and dashboards to find insights, test ideas and make decisions you can explain.',
    author: 'Max',
    price: 90,
    oldPrice: 130,
  },
];

const categories: ('All' | Category)[] = ['All', 'Design', 'Cloud', 'Marketing', 'Business'];

const imgPath = (name: string) => `/imgSecondpage/${name}`;
const PAGE_SIZE = 2;
const ARTICLES_INITIAL = 4;

const arrowClass =
  'flex h-[45px] w-[45px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#49BBBD] text-[22px] text-white transition-colors duration-200 hover:bg-[#3aa5a7] disabled:cursor-default disabled:bg-[#49BBBD80] sm:h-[50px] sm:w-[50px]';

export const SecondPageMain = () => {
  const [page, setPage] = useState(0);
  const [showAllRelated, setShowAllRelated] = useState(false);

  const pages = Math.ceil(relatedPosts.length / PAGE_SIZE);
  const relatedVisible = showAllRelated
    ? relatedPosts
    : relatedPosts.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const [category, setCategory] = useState<'All' | Category>('All');
  const [showAllArticles, setShowAllArticles] = useState(false);
  const filtered = useMemo(
    () => (category === 'All' ? articles : articles.filter((a) => a.category === category)),
    [category],
  );
  const articlesVisible = showAllArticles ? filtered : filtered.slice(0, ARTICLES_INITIAL);
  const canExpand = filtered.length > ARTICLES_INITIAL;

  return (
    <div className='mx-auto w-full max-w-[1440px] overflow-x-hidden px-4 pb-12 sm:px-6 lg:px-8'>
      <Stagger as='section' className='mt-16 w-full sm:mt-24'>
        <Item
          as='p'
          className='mb-6 max-w-2xl text-center font-[Poppins] text-[16px] text-[#696984] sm:text-left'
        >
          Hand-picked stories on learning, careers and technology, updated every week by our
          editors.
        </Item>
        <div className='grid grid-cols-2 justify-items-center gap-4 sm:gap-6 md:grid-cols-4'>
          {readingList.map((r) => (
            <Item
              key={r.img}
              as='img'
              src={imgPath(r.img)}
              alt={r.alt}
              loading='lazy'
              whileHover={{ y: -5, scale: 1.02, transition: smoothSpring }}
              whileTap={{ scale: 0.98 }}
              className='h-auto w-full max-w-[280px] cursor-pointer rounded-xl object-contain transition-shadow duration-300 hover:shadow-lg'
            />
          ))}
        </div>
      </Stagger>
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55, ease }}
        className='mt-16 w-full rounded-2xl bg-[#bfd7f0] px-4 pb-12 shadow-sm sm:mt-24 sm:px-8'
      >
        <Stagger trigger='load' stagger={0.08} delay={0.12}>
          <SectionHeader
            title='Related Blog'
            action={{
              label: showAllRelated ? 'Show less' : 'See all',
              expanded: showAllRelated,
              onClick: () => {
                setShowAllRelated((s) => !s);
                setPage(0);
              },
            }}
          />
        </Stagger>
        <AnimatePresence mode='wait' initial={false}>
          <Stagger
            key={showAllRelated ? 'all' : `page-${page}`}
            trigger='load'
            stagger={0.08}
            delay={0}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.18, ease } }}
            className='grid grid-cols-1 items-stretch justify-items-center gap-8 lg:grid-cols-2'
          >
            {relatedVisible.map((p) => (
              <RelatedCard key={p.id} post={p} />
            ))}
          </Stagger>
        </AnimatePresence>
        {!showAllRelated && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.15, ease }}
            className='mt-8 flex items-center justify-center gap-4 sm:justify-end'
          >
            <span className='mr-2 font-[Poppins] text-[14px] font-medium text-[#2F327D]'>
              {page + 1} / {pages}
            </span>
            <motion.button
              type='button'
              {...(page === 0 ? {} : press.icon)}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              aria-label='Previous posts'
              className={arrowClass}
            >
              ‹
            </motion.button>
            <motion.button
              type='button'
              {...(page === pages - 1 ? {} : press.icon)}
              onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
              disabled={page === pages - 1}
              aria-label='Next posts'
              className={arrowClass}
            >
              ›
            </motion.button>
          </motion.div>
        )}
      </motion.section>
      <section className='mt-16 w-full sm:mt-24'>
        <Stagger amount={0.1}>
          <SectionHeader
            title='Marketing Articles'
            action={
              canExpand
                ? {
                    label: showAllArticles ? 'Show less' : 'See all',
                    expanded: showAllArticles,
                    onClick: () => setShowAllArticles((s) => !s),
                  }
                : undefined
            }
          />
          <Item className='mb-8 flex flex-wrap gap-3' role='tablist'>
            {categories.map((c) => {
              const isActive = category === c;
              return (
                <button
                  key={c}
                  type='button'
                  role='tab'
                  aria-selected={isActive}
                  onClick={() => {
                    setCategory(c);
                    setShowAllArticles(false);
                  }}
                  className={`relative cursor-pointer rounded-full px-5 py-2 font-[Poppins] text-[15px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'bg-white text-[#2F327D] shadow-sm hover:bg-[#bfd7f0]/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId='active-category-pill'
                      transition={smoothSpring}
                      className='absolute inset-0 rounded-full bg-[#49BBBD] shadow-md'
                    />
                  )}
                  <span className='relative z-10'>{c}</span>
                </button>
              );
            })}
          </Item>
        </Stagger>
        <AnimatePresence mode='wait'>
          <Stagger
            key={`${category}-${showAllArticles}`}
            trigger='load'
            stagger={0.07}
            delay={0}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.2, ease } }}
            className='grid grid-cols-1 items-stretch justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-4'
          >
            {articlesVisible.map((a) => (
              <ArticleCard key={a.id} a={a} />
            ))}
          </Stagger>
        </AnimatePresence>
      </section>
    </div>
  );
};
