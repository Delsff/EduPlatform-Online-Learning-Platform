import { type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NavLink } from 'react-router-dom';

type NavItem = { label: string; to: string };

type BurgerLinesProps = {
  open: boolean;
  variant?: 'light' | 'dark';
};

export const BurgerLines = ({ open, variant = 'dark' }: BurgerLinesProps) => {
  const lineColor = open || variant === 'dark' ? 'bg-white' : 'bg-[#2F327D]';

  return (
    <>
      <motion.span
        animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        className={`block h-0.5 w-6 transition-colors ${lineColor}`}
      />
      <motion.span
        animate={{ opacity: open ? 0 : 1 }}
        className={`block h-0.5 w-6 transition-colors ${lineColor}`}
      />
      <motion.span
        animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        className={`block h-0.5 w-6 transition-colors ${lineColor}`}
      />
    </>
  );
};

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

type Props = {
  open: boolean;
  items: NavItem[];
  onClose: () => void;
  children?: ReactNode;
};

export const MobileMenu = ({ open, items, onClose, children }: Props) => (
  <AnimatePresence>
    {open && (
      <motion.div
        id='mobile-menu'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className='fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-black/80 backdrop-blur-sm lg:hidden'
      >
        <motion.ul
          variants={list}
          initial='hidden'
          animate='show'
          className='flex flex-col items-center gap-8'
        >
          {items.map((i) => (
            <motion.li key={i.to} variants={item}>
              <NavLink
                to={i.to}
                end={i.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `font-[Poppins] text-[26px] font-medium ${
                    isActive ? 'text-yellow-600' : 'text-white'
                  }`
                }
              >
                {i.label}
              </NavLink>
            </motion.li>
          ))}
        </motion.ul>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
          className='mt-4 flex gap-4'
        >
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
