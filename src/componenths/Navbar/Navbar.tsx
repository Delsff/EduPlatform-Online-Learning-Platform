import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Appear } from '../RevealAnimation';
import { OpenWindowStore } from '../../StoreOpen/OpenWindowLogin';
import { OpenWindowStoreRegistr } from '../../StoreOpen/OpenWindowRegistation';
import { BurgerLines, MobileMenu } from './MobileMenu';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'Careers', to: '/careers' },
  { label: 'Blog', to: '/blog' },
  { label: 'About us', to: '/about' },
];

type Variant = 'light' | 'dark';

const themes: Record<Variant, { logo: string; link: string }> = {
  dark: {
    logo: '/imgHeader/logo.png',
    link: 'text-white hover:text-gray-300',
  },
  light: {
    logo: '/imgSecondpage/Group2.png',
    link: 'text-[#2F327D] hover:text-[#49BBBD]',
  },
};

export const Navbar = ({ variant = 'dark' }: { variant?: Variant }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  const theme = themes[variant];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-[Poppins] text-[25px] font-medium transition-colors ${
      isActive ? 'text-yellow-600' : theme.link
    }`;

  return (
    <>
      <Appear variant='fade' trigger='load' className='mx-auto w-full max-w-[1465px] px-6 lg:px-10'>
        <nav className='flex h-[83px] items-center justify-between'>
          <Link to='/' onClick={close}>
            <img
              src={theme.logo}
              alt='TOTC logo'
              className='h-10 w-auto shrink-0 object-contain sm:h-12 lg:h-[60px]'
            />
          </Link>
          <ul className='hidden gap-[60px] lg:flex'>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className='hidden gap-5 lg:flex'>
            <OpenWindowStore variant={variant} />
            <OpenWindowStoreRegistr variant={variant} />
          </div>
          <button
            type='button'
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls='mobile-menu'
            className='relative z-50 flex cursor-pointer flex-col gap-[5px] p-2 lg:hidden'
          >
            <BurgerLines open={menuOpen} variant={variant} />
          </button>
        </nav>
      </Appear>
      <MobileMenu open={menuOpen} items={navItems} onClose={close}>
        <OpenWindowStore variant='dark' />
        <OpenWindowStoreRegistr variant='dark' />
      </MobileMenu>
    </>
  );
};
