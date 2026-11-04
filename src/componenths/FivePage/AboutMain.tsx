import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Appear, Item, Stagger } from '../RevealAnimation';

const allBooks = [
  {
    id: 1,
    category: 'book',
    img: '/imgAboutus/book1.png',
    title: 'All Benefits of PLUS',
    price: '$24',
  },
  {
    id: 2,
    category: 'book',
    img: '/imgAboutus/book2.png',
    title: 'All Benefits of PLUS',
    price: '$24',
  },
  {
    id: 3,
    category: 'book',
    img: '/imgAboutus/book3.png',
    title: 'JavaScript for Beginners',
    price: '$19',
  },
  {
    id: 4,
    category: 'book',
    img: '/imgAboutus/book4.png',
    title: 'Mastering TypeScript',
    price: '$29',
  },
  {
    id: 5,
    category: 'book',
    img: '/imgAboutus/book5.png',
    title: 'CSS Layouts Handbook',
    price: '$17',
  },
  {
    id: 6,
    category: 'book',
    img: '/imgAboutus/book6.png',
    title: 'React Patterns Guide',
    price: '$27',
  },
  {
    id: 14,
    category: 'book',
    img: '/imgAboutus/book1.png',
    title: 'Node.js in Practice',
    price: '$32',
  },
  {
    id: 15,
    category: 'book',
    img: '/imgAboutus/book2.png',
    title: 'Clean Code Essentials',
    price: '$22',
  },
  {
    id: 7,
    category: 'course',
    img: '/imgAboutus/book1.png',
    title: 'Advanced React Course',
    price: '$49',
  },
  {
    id: 16,
    category: 'course',
    img: '/imgAboutus/book2.png',
    title: 'TypeScript Bootcamp',
    price: '$45',
  },
  {
    id: 17,
    category: 'course',
    img: '/imgAboutus/book3.png',
    title: 'Node.js & Express Course',
    price: '$55',
  },
  {
    id: 9,
    category: 'notes',
    img: '/imgAboutus/book3.png',
    title: 'Frontend Notes',
    price: '$15',
  },
  {
    id: 18,
    category: 'notes',
    img: '/imgAboutus/book4.png',
    title: 'React Hooks Cheat Sheet',
    price: '$9',
  },
  {
    id: 19,
    category: 'notes',
    img: '/imgAboutus/book5.png',
    title: 'Git & GitHub Notes',
    price: '$8',
  },
  {
    id: 10,
    category: 'project',
    img: '/imgAboutus/book4.png',
    title: 'E-commerce App Project',
    price: '$35',
  },
  {
    id: 20,
    category: 'project',
    img: '/imgAboutus/book5.png',
    title: 'Task Manager Project',
    price: '$25',
  },
  {
    id: 21,
    category: 'project',
    img: '/imgAboutus/book6.png',
    title: 'Portfolio Website Project',
    price: '$20',
  },
  {
    id: 11,
    category: 'podcast',
    img: '/imgAboutus/book5.png',
    title: 'Tech Career Podcast Ep. 1',
    price: 'Free',
  },
  {
    id: 22,
    category: 'podcast',
    img: '/imgAboutus/book1.png',
    title: 'Tech Career Podcast Ep. 2',
    price: 'Free',
  },
  {
    id: 23,
    category: 'podcast',
    img: '/imgAboutus/book2.png',
    title: 'Freelancing Talks Ep. 1',
    price: 'Free',
  },
  {
    id: 12,
    category: 'about',
    img: '/imgAboutus/book6.png',
    title: 'School Guidebook',
    price: '$10',
  },
  {
    id: 24,
    category: 'about',
    img: '/imgAboutus/book3.png',
    title: 'Our Teaching Method',
    price: 'Free',
  },
  {
    id: 13,
    category: 'review',
    img: '/imgAboutus/book1.png',
    title: 'Student Success Reviews',
    price: 'Free',
  },
  {
    id: 25,
    category: 'review',
    img: '/imgAboutus/book4.png',
    title: 'Graduate Stories 2026',
    price: 'Free',
  },
];

const BOOKS_PER_PAGE = 6;

interface AboutMainProps {
  activeTab: string;
}

export const AboutMain = ({ activeTab }: AboutMainProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showAll, setShowALl] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
    setShowALl(false);
  }, [activeTab]);

  const filteredBooks = allBooks.filter((book) => book.category === activeTab);

  const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);

  const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
  const currentBooks = showAll
    ? filteredBooks
    : filteredBooks.slice(startIndex, startIndex + BOOKS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }
  };

  return (
    <main className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10'>
      <Appear variant='up' amount={0.1}>
        <h1 className='text-[26px] sm:text-[30px] font-medium font-[Poppins] mt-5 mb-8 text-[#252641] capitalize'>
          {activeTab} Collection
        </h1>
      </Appear>
      {filteredBooks.length === 0 ? (
        <div className='text-center py-16 text-gray-400 font-[Poppins] text-xl'>
          No items found for "{activeTab}" yet.
        </div>
      ) : (
        <>
          <AnimatePresence mode='wait'>
            <motion.div
              key={`${activeTab}-${currentPage}-${showAll}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              <Stagger stagger={0.08} amount={0.1} className='w-full'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center'>
                  {currentBooks.map((book) => (
                    <Item key={book.id} variant='up' className='w-full flex justify-center'>
                      <motion.div
                        whileHover={{ y: -8 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className='w-full max-w-[420px] lg:max-w-[483px] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl flex flex-col justify-between'
                      >
                        <div className='w-full overflow-hidden'>
                          <motion.img
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.5 }}
                            src={book.img}
                            alt={book.title}
                            className='w-full h-auto object-cover'
                          />
                        </div>
                        <div className='flex justify-between items-center p-6 bg-white'>
                          <p className='text-[20px] sm:text-[25px] font-medium text-[#252641] font-[Poppins]'>
                            {book.title}
                          </p>
                          <span className='text-[#49BBBD] text-[24px] sm:text-[30px] font-bold font-[Poppins]'>
                            {book.price}
                          </span>
                        </div>
                      </motion.div>
                    </Item>
                  ))}
                </div>
              </Stagger>
            </motion.div>
          </AnimatePresence>
          {totalPages > 1 && (
            <Appear
              variant='up'
              delay={0.2}
              amount={0.1}
              className='flex justify-center items-center gap-3 mt-16'
            >
              {!showAll && (
                <div className='flex justify-center items-center gap-3'>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 rounded-lg font-[Poppins] text-[16px] transition-colors ${
                      currentPage === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-[#F0F0F0] text-[#696969] hover:bg-[#49BBBD] hover:text-white'
                    }`}
                  >
                    Prev
                  </motion.button>
                  {Array.from({ length: totalPages }, (_, index) => {
                    const pageNumber = index + 1;
                    const isActive = pageNumber === currentPage;

                    return (
                      <motion.button
                        key={pageNumber}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={() => handlePageChange(pageNumber)}
                        className={`w-11 h-11 rounded-lg font-[Poppins] text-[18px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#49BBBD] text-white shadow-md'
                            : 'bg-[#F0F0F0] text-[#696969] hover:bg-[#49BBBD]/20'
                        }`}
                      >
                        {pageNumber}
                      </motion.button>
                    );
                  })}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 rounded-lg font-[Poppins] text-[16px] transition-colors ${
                      currentPage === totalPages
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-[#F0F0F0] text-[#696969] hover:bg-[#49BBBD] hover:text-white'
                    }`}
                  >
                    Next
                  </motion.button>
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowALl((prev) => !prev)}
                className='px-6 py-2 rounded-lg font-[Poppins] text-[16px] bg-[#49BBBD] text-white'
              >
                {showAll ? 'Show less' : 'Show All'}
              </motion.button>
            </Appear>
          )}
        </>
      )}
    </main>
  );
};
