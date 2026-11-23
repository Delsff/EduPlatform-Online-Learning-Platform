import { useState } from 'react';
import { Stagger, Item, Appear, press } from '../RevealAnimation';

type Article = {
  id: number;
  title: string;
  category: string;
  categoryImg?: string;
  preview: string;
  fullContent: string;
  image: string;
  date: string;
  readTime: string;
  isVideo?: boolean;
};

const articlesList: Article[] = [
  {
    id: 1,
    title: 'Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution',
    category: 'NEWS',
    categoryImg: '/imgMainSecond/Group41.png',
    preview:
      'Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...',
    fullContent:
      'Class Technologies Inc., created by Blackboard co-founder Michael Chasen, announced today that it has raised $30 million in Series A funding. The platform enhances Zoom with dedicated tools for educators, including gradebooks, proctored exams, automated attendance, and real-time student engagement tracking. This funding will accelerate global expansion and continuous product innovation.',
    image: '/imgMainSecond/Group40.png',
    date: 'October 24, 2026',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Class Technologies Inc. Closes $30 Million Series A Financing to Meet High Demand',
    category: 'PRESS RELEASE',
    preview:
      'Class Technologies Inc., the company that created Class, closes funding to expand global reach...',
    fullContent:
      'Demand for hybrid and remote education tools continues to skyrocket worldwide. Class Technologies Inc. has expanded its infrastructure to support thousands of active higher-education institutions and school districts. The new capital will be used to enhance platform security, scale customer support, and deploy artificial intelligence features for course creation.',
    image: '/imgMainSecond/Rectangle33.png',
    date: 'October 20, 2026',
    readTime: '4 min read',
    isVideo: true,
  },
  {
    id: 3,
    title: 'How Virtual Classrooms are Revolutionizing Student Engagement in 2026',
    category: 'NEWS',
    preview:
      'Discover how real-time interaction tools are boosting student participation rates across universities...',
    fullContent:
      'Traditional lecture formats are shifting toward interactive online experiences. Studies show that features like breakout podiums, instant polls, and live quizzes increase student retention by over 40%. Instructors can now tailor their teaching styles based on real-time engagement analytics.',
    image: '/imgMainSecond/Group46.png',
    date: 'October 15, 2026',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'Top 5 Tips for Instructors Transitioning to Hybrid Teaching Platforms',
    category: 'NEWS',
    preview:
      'Expert advice on lesson planning, managing online attendance, and fostering active student discussions...',
    fullContent:
      'Transitioning to hybrid teaching requires structured communication and flexible digital tools. Key recommendations include setting clear attendance expectations, using automated gradebooks to save time, and encouraging private one-on-one student discussions during office hours.',
    image: '/imgMainSecond/Group48.png',
    date: 'October 10, 2026',
    readTime: '3 min read',
  },
];

type Testimonial = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  review: string;
  rating: number;
  reviewsCount: number;
  source: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Gloria Rose',
    role: 'Student',
    avatar: '/imgMainSecond/MaskGroup.png',
    review:
      "Thank you so much for your help. It's exactly what I've been looking for. You won't regret it. It really saves me time and effort. TOTC is exactly what our business has been lacking.",
    rating: 5,
    reviewsCount: 12,
    source: 'Yelp',
  },
  {
    id: 2,
    name: 'John Conor',
    role: 'Teacher',
    avatar: '/imgMainSecond/studentwithbooks.jpg',
    review:
      'Teaching online has never been this seamless. Managing class rosters, assignments, and live discussions all in one clean space has transformed my workflow!',
    rating: 5,
    reviewsCount: 28,
    source: 'Trustpilot',
  },
];

export const ThreeMain: React.FC = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const currentTestimonial = testimonials[currentTestimonialIndex];

  const handleNextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handleSubmitAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;
    alert('Thank you! Your assessment has been submitted.');
    setNewReviewName('');
    setNewReviewText('');
    setNewReviewRating(5);
    setIsAssessmentModalOpen(false);
  };

  const mainArticle = articlesList[0];
  const sideArticles = articlesList.slice(1);

  return (
    <>
      <Stagger
        as='div'
        className='mx-auto flex w-full max-w-[1520px] flex-col gap-16 overflow-hidden px-4 py-12 md:gap-24 md:px-8'
      >
        <Appear
          as='div'
          variant='up'
          className='flex w-full flex-col items-center justify-between gap-12 lg:flex-row lg:items-start'
        >
          <div className='flex w-full max-w-xl flex-col gap-5 text-left lg:max-w-2xl'>
            <p className='text-base font-medium tracking-wider text-[#696984] md:text-xl'>
              ---- TESTIMONIAL
            </p>
            <h1 className='text-3xl font-bold leading-tight text-[#2F327D] md:text-5xl'>
              What They Say?
            </h1>
            <div className='flex flex-col gap-4 font-[Poppins] text-lg font-medium leading-relaxed text-[#696984] md:text-2xl'>
              <p>TOTC has got more than 100k positive ratings from our users around the world.</p>
              <p>Some of the students and teachers were greatly helped by the Skilline.</p>
              <p>Are you too? Please give your assessment.</p>
            </div>
            <div className='mt-4 w-full sm:w-auto'>
              <Item
                as='button'
                type='button'
                {...press.button}
                onClick={() => setIsAssessmentModalOpen(true)}
                className='group flex h-[75px] w-full cursor-pointer items-center justify-between rounded-full border border-[#49BBBD] px-6 text-left text-lg font-medium text-[#49BBBD] transition-all hover:bg-teal-50/50 sm:w-[330px]'
              >
                <span>Write your assessment</span>
                <span className='flex h-12 w-12 items-center justify-center rounded-full border border-[#49BBBD] text-2xl transition-all group-hover:bg-[#49BBBD] group-hover:text-white'>
                  →
                </span>
              </Item>
            </div>
          </div>
          <div className='relative flex w-full max-w-[620px] flex-col items-center lg:items-end'>
            <div className='relative w-full px-4 sm:px-0'>
              <img
                src={currentTestimonial.avatar}
                alt='Student'
                className='aspect-4/5 w-full rounded-2xl object-cover object-top transition-all duration-300'
              />
              <Item
                as='button'
                type='button'
                {...press.icon}
                onClick={handleNextTestimonial}
                aria-label='Next testimonial'
                className='absolute top-1/2 right-6 z-20 flex h-14 w-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-100 bg-white text-2xl text-[#1EA4CE] shadow-xl transition-all hover:bg-gray-100 sm:-right-6 sm:h-20 sm:w-20 sm:text-3xl'
              >
                →
              </Item>
            </div>
            <div className='relative z-10 -mt-20 flex w-[90%] flex-col gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-2xl transition-all duration-300 sm:-mt-30 sm:w-[540px] sm:p-8 lg:mr-8'>
              <img
                src='/imgMainSecond/Rectangle30.png'
                alt='decor'
                className='absolute -top-6 -left-6 hidden h-16 w-16 object-contain sm:block sm:h-20 sm:w-20'
              />
              <div className='flex items-stretch gap-4'>
                <div className='hidden w-1 rounded-full bg-[#49BBBD]/30 sm:block' />
                <p className='text-left font-[Poppins] text-sm font-normal leading-relaxed text-[#696984] sm:text-lg'>
                  "{currentTestimonial.review}"
                </p>
              </div>
              <div className='mt-2 flex w-full items-center justify-between border-t border-gray-100 pt-4'>
                <p className='font-[Poppins] text-base font-semibold text-[#2F327D] sm:text-xl'>
                  {currentTestimonial.name}
                </p>
                <div className='flex flex-col items-end gap-1'>
                  <img
                    src='/imgMainSecond/Group 29.png'
                    alt='Stars'
                    className='h-4 object-contain'
                  />
                  <p className='font-[Poppins] text-xs text-[#696984] sm:text-sm'>
                    {currentTestimonial.reviewsCount} reviews at {currentTestimonial.source}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Appear>
        <Appear as='div' variant='up' className='flex w-full flex-col gap-12'>
          <div className='mx-auto flex max-w-2xl flex-col gap-3 text-center'>
            <h1 className='font-[Nunito_Sans] text-3xl font-bold leading-tight text-[#2F327D] md:text-4xl'>
              Latest News and Resources
            </h1>
            <p className='font-[Poppins] text-base font-medium text-[#696984] md:text-xl'>
              See the developments that have occurred to TOTC in the world
            </p>
          </div>
          <div className='flex w-full flex-col items-start justify-center gap-12 xl:flex-row'>
            <div
              onClick={() => setSelectedArticle(mainArticle)}
              className='group flex w-full cursor-pointer flex-col gap-5 text-left xl:max-w-[500px]'
            >
              <div className='relative aspect-4/3 max-h-[380px] w-full overflow-hidden rounded-2xl bg-gray-100'>
                <img
                  src={mainArticle.image}
                  alt={mainArticle.title}
                  className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                />
              </div>
              <div className='mt-2'>
                {mainArticle.categoryImg ? (
                  <img
                    src={mainArticle.categoryImg}
                    alt='Category Tag'
                    className='mb-3 h-8 object-contain'
                  />
                ) : (
                  <span className='mb-3 inline-block rounded-md bg-[#49BBBD]/10 px-3 py-1 font-[Poppins] text-xs font-semibold text-[#49BBBD]'>
                    {mainArticle.category}
                  </span>
                )}
                <h3 className='mb-3 font-[Poppins] text-xl font-semibold leading-snug text-[#252641] transition-colors group-hover:text-[#49BBBD] md:text-2xl'>
                  {mainArticle.title}
                </h3>
                <p className='mb-4 font-[Poppins] text-base font-normal leading-relaxed text-[#696984] md:text-lg'>
                  {mainArticle.preview}
                </p>
                <button
                  type='button'
                  className='font-medium text-[#696984] underline transition-colors group-hover:text-[#49BBBD] md:text-lg'
                >
                  Read more
                </button>
              </div>
            </div>
            <div className='flex w-full flex-col gap-8 xl:flex-1'>
              {sideArticles.map((article, idx) => (
                <div
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className={`group flex w-full cursor-pointer flex-col items-start gap-6 ${
                    idx !== sideArticles.length - 1 ? 'border-b border-gray-100 pb-6' : ''
                  } sm:flex-row`}
                >
                  <div className='relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-60'>
                    <img
                      src={article.image}
                      alt={article.title}
                      className='h-full w-full object-cover transition-transform group-hover:scale-105'
                    />
                    {article.isVideo ? (
                      <img
                        src='/imgMainSecond/Group44.png'
                        alt='play'
                        className='absolute inset-0 m-auto h-12 w-12 object-contain transition-transform group-hover:scale-110'
                      />
                    ) : (
                      <span className='absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 font-[Poppins] text-xs font-semibold text-[#49BBBD] shadow-sm'>
                        {article.category}
                      </span>
                    )}
                  </div>
                  <div className='flex flex-1 flex-col justify-center gap-2 text-left'>
                    <h4 className='font-[Poppins] text-lg font-semibold leading-snug text-[#252641] transition-colors group-hover:text-[#49BBBD] md:text-xl'>
                      {article.title}
                    </h4>
                    <p className='font-[Poppins] text-sm font-normal leading-relaxed text-[#696984] md:text-base'>
                      {article.preview}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Appear>
      </Stagger>
      {selectedArticle && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm'>
          <div className='relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 text-left shadow-2xl md:p-8'>
            <button
              type='button'
              onClick={() => setSelectedArticle(null)}
              className='absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-xl font-bold text-gray-500 hover:bg-gray-200'
            >
              ✕
            </button>
            <div className='mb-4 flex items-center gap-3'>
              <span className='rounded-md bg-[#49BBBD]/10 px-3 py-1 font-[Poppins] text-xs font-semibold text-[#49BBBD]'>
                {selectedArticle.category}
              </span>
              <span className='text-xs font-medium text-gray-400'>{selectedArticle.date}</span>
              <span className='text-xs font-medium text-gray-400'>
                • {selectedArticle.readTime}
              </span>
            </div>
            <h2 className='mb-4 font-[Poppins] text-2xl font-bold leading-snug text-[#2F327D] md:text-3xl'>
              {selectedArticle.title}
            </h2>
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className='mb-6 h-64 w-full rounded-xl object-cover md:h-80'
            />
            <p className='font-[Poppins] text-base leading-relaxed text-[#696984] md:text-lg'>
              {selectedArticle.fullContent}
            </p>
            <div className='mt-8 flex justify-end border-t border-gray-100 pt-4'>
              <button
                type='button'
                onClick={() => setSelectedArticle(null)}
                className='cursor-pointer rounded-full bg-[#49BBBD] px-6 py-2.5 font-[Poppins] font-medium text-white transition hover:bg-[#38999A]'
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
      {isAssessmentModalOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm'>
          <div className='w-full max-w-md rounded-2xl bg-white p-6 text-left shadow-2xl'>
            <h3 className='mb-2 text-2xl font-bold text-[#2F327D]'>Write Your Assessment</h3>
            <p className='mb-4 text-sm text-[#696984]'>
              Share your feedback with thousands of students and teachers around the world.
            </p>
            <form onSubmit={handleSubmitAssessment} className='flex flex-col gap-4'>
              <div>
                <label className='mb-1 block text-sm font-medium text-gray-700'>Your Name</label>
                <input
                  type='text'
                  required
                  placeholder='e.g., Alex Johnson'
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  className='h-11 w-full rounded-xl border border-gray-300 px-4 font-medium text-gray-800 outline-none transition focus:border-[#49BBBD]'
                />
              </div>
              <div>
                <label className='mb-1 block text-sm font-medium text-gray-700'>Rating</label>
                <select
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                  className='h-11 w-full rounded-xl border border-gray-300 px-4 font-medium text-gray-800 outline-none transition focus:border-[#49BBBD]'
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                  <option value={3}>⭐⭐⭐ (3 Stars)</option>
                  <option value={2}>⭐⭐ (2 Stars)</option>
                  <option value={1}>⭐ (1 Stars)</option>
                </select>
              </div>
              <div>
                <label className='mb-1 block text-sm font-medium text-gray-700'>Your Review</label>
                <textarea
                  rows={4}
                  required
                  placeholder='How did TOTC help your study or business?'
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  className='w-full rounded-xl border border-gray-300 p-3 font-medium text-gray-800 outline-none transition focus:border-[#49BBBD]'
                />
              </div>
              <div className='mt-2 flex justify-end gap-3'>
                <button
                  type='button'
                  onClick={() => setIsAssessmentModalOpen(false)}
                  className='cursor-pointer rounded-full border border-gray-300 px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-100'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  className='cursor-pointer rounded-full bg-[#49BBBD] px-5 py-2.5 font-medium text-white transition hover:bg-[#38999A]'
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
