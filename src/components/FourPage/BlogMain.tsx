import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { Stagger, Item, press, fade, gridV, cardV, fadeLeft } from '../RevealAnimation';
import { RelatedCard, SectionHeader } from '../SecondPage/SecondPageMain/FirstPartSecondmain';
import { relatedPosts } from '../SecondPage/SecondPageMain/SecondPartSecondMain';
import { ease } from '../RevealAnimation';

const PAGE_SIZE = 2;
const tags = ['Affordable', 'Stunning', 'Making', 'Madbrains'];

const tagsById: Record<number, string[]> = {
  1: ['Affordable', 'Making'],
  2: ['Stunning', 'Madbrains'],
  3: ['Making', 'Affordable'],
  4: ['Madbrains', 'Stunning'],
};

const arrowClass =
  'flex h-[45px] w-[45px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#49BBBD] text-[22px] text-white transition-colors hover:bg-[#3aa5a7] disabled:cursor-default disabled:bg-[#49BBBD80] sm:h-[50px] sm:w-[50px]';

export const BlogMain = () => {
  const [following, setFollowing] = useState(false);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const filtered = useMemo(
    () =>
      activeTag ? relatedPosts.filter((p) => tagsById[p.id]?.includes(activeTag)) : relatedPosts,
    [activeTag],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = showAll
    ? filtered
    : filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const selectTag = (tag: string) => {
    setActiveTag((t) => (t === tag ? null : tag));
    setPage(0);
  };
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const state = inView ? 'show' : 'hidden';
  const revealed = useRef(false);
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => {
      revealed.current = true;
    }, 1800);
    return () => clearTimeout(t);
  }, [inView]);
  return (
    <div className='mx-auto flex max-w-7xl flex-col px-4 pb-12 sm:px-6 lg:px-8'>
      <Stagger as='section' trigger='load' stagger={0.1} delay={0.1}>
        <Item
          as='h1'
          className='mt-10 font-[Poppins] text-[32px] font-bold text-[#2F327D] sm:text-[40px]'
        >
          Why SwiftUI Should Be on the Radar of Every Mobile Developer
        </Item>
        <Item as='p' className='mt-4 font-[Poppins] text-[14px] text-[#696984] sm:text-[16px]'>
          6 min read · Updated this week
        </Item>
        <Item
          as='p'
          className='mt-6 font-[Poppins] text-[18px] leading-relaxed text-[#696984] sm:text-[22px]'
        >
          SwiftUI lets you describe an interface once and run it on iPhone, iPad and Mac. Live
          previews, less boilerplate and built-in animations make it faster to ship and easier to
          maintain. In this article we look at how it differs from UIKit, where it still has limits,
          and how to start building real screens today.
        </Item>
        <Item className='mt-8 flex flex-wrap gap-3' role='group' aria-label='Topics'>
          {tags.map((tag) => {
            const active = activeTag === tag;
            return (
              <motion.button
                key={tag}
                type='button'
                aria-pressed={active}
                onClick={() => selectTag(tag)}
                {...press.button}
                className={`h-9 cursor-pointer rounded-xl border-2 px-4 font-[Poppins] text-[13px] font-bold transition-colors sm:text-[14px] ${active ? 'border-[#49BBBD] bg-[#49BBBD] text-white' : 'border-[#49BBBD1A] text-[#696984] hover:border-[#49BBBD]'}`}
              >
                {tag}
              </motion.button>
            );
          })}
        </Item>
      </Stagger>
      <hr className='mt-8 border-gray-200' />
      <Stagger amount={0.3} className='my-6 flex items-center justify-between gap-4'>
        <Item className='flex items-center gap-4'>
          <img
            src='/imgThreePage/girl.png'
            alt='Lina'
            className='h-14 w-14 rounded-full object-cover'
          />
          <div className='flex flex-col'>
            <span className='font-[Poppins] text-[14px] text-[#696984]'>Written by</span>
            <span className='font-[Poppins] text-[18px] font-semibold text-[#2F327D]'>Lina</span>
            <span className='font-[Poppins] text-[13px] text-[#696984]'>
              {following ? '1,249 followers' : '1,248 followers'}
            </span>
          </div>
        </Item>
        <Item>
          <motion.button
            type='button'
            aria-pressed={following}
            onClick={() => setFollowing((f) => !f)}
            {...press.button}
            className={`h-[45px] w-[140px] cursor-pointer rounded-lg border font-[Poppins] font-medium transition-colors sm:w-[200px] ${
              following
                ? 'border-[#49BBBD] bg-[#49BBBD] text-white'
                : 'border-[#49BBBD] text-[#49BBBD] hover:bg-[#49BBBD] hover:text-white'
            }`}
          >
            <AnimatePresence mode='wait' initial={false}>
              <motion.span
                key={following ? 'on' : 'off'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className='block'
              >
                {following ? 'Following ✓' : 'Follow'}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </Item>
      </Stagger>
      <motion.section
        ref={sectionRef}
        variants={fade}
        custom={0}
        initial='hidden'
        animate={state}
        className='mt-12 w-full rounded-2xl bg-[#bfd7f0] px-4 pb-12 shadow-sm sm:px-8'
      >
        <motion.div variants={fadeLeft} custom={0.15} initial='hidden' animate={state}>
          <SectionHeader
            title='Related Blog'
            action={
              filtered.length > PAGE_SIZE
                ? {
                    label: showAll ? 'Show less' : 'See all',
                    expanded: showAll,
                    onClick: () => {
                      setShowAll((s) => !s);
                      setPage(0);
                    },
                  }
                : undefined
            }
          />
        </motion.div>
        <AnimatePresence mode='wait' initial={false}>
          {visible.length === 0 ? (
            <motion.p
              key={`empty-${activeTag}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.16, ease } }}
              className='py-10 text-center font-[Poppins] text-[#2F327D]'
            >
              No posts for “{activeTag}” yet.
            </motion.p>
          ) : (
            <motion.div
              key={`${activeTag}-${showAll ? 'all' : page}`}
              variants={gridV}
              initial='hidden'
              animate={state}
              exit='exit'
              className='grid grid-cols-1 items-stretch justify-items-center gap-8 lg:grid-cols-2'
            >
              {visible.map((p) => (
                <motion.div key={p.id} variants={cardV} className='flex w-full justify-center'>
                  <RelatedCard post={p} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        {!showAll && filtered.length > PAGE_SIZE && (
          <motion.div
            variants={fade}
            custom={revealed.current ? 0.1 : 0.85}
            initial='hidden'
            animate={state}
            className='mt-8 flex items-center justify-center gap-4 sm:justify-end'
          >
            {!showAll && filtered.length > PAGE_SIZE && (
              <motion.div
                variants={fade}
                custom={revealed.current ? 0.1 : 0.85}
                initial='hidden'
                animate={state}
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
          </motion.div>
        )}
      </motion.section>
    </div>
  );
};
