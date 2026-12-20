import { useState } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

type Props = {
  registration: UseFormRegisterReturn;
  placeholder?: string;
  className?: string;
};

export const PasswordInput = ({ registration, placeholder, className = '' }: Props) => {
  const [show, setShow] = useState(false);

  return (
    <div className='relative w-full'>
      <input
        type={show ? 'text' : 'password'}
        {...registration}
        placeholder={placeholder}
        className={`${className} pr-14`}
      />
      <button
        type='button'
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Hide password' : 'Show password'}
        className='absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition-colors hover:text-[#49BBBD]'
      >
        <svg
          width='22'
          height='22'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          {show ? (
            <>
              <path d='M3 3l18 18' />
              <path d='M10.6 5.1A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1' />
              <path d='M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 4-.9' />
              <path d='M9.9 9.9a3 3 0 0 0 4.2 4.2' />
            </>
          ) : (
            <>
              <path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z' />
              <circle cx='12' cy='12' r='3' />
            </>
          )}
        </svg>
      </button>
    </div>
  );
};
