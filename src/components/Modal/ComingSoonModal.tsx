import { ModalShell } from './ModalShell';

type Props = {
  open: boolean;
  onClose: () => void;
  platform: 'Android' | 'iOS';
};

export const ComingSoonModal = ({ open, onClose, platform }: Props) => (
  <ModalShell
    open={open}
    onClose={onClose}
    className='mx-4 w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl'
  >
    <div className='mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#49BBBD]/15 text-[#49BBBD]'>
      <svg
        viewBox='0 0 24 24'
        className='h-8 w-8'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z' />
      </svg>
    </div>
    <h3 className='font-[Poppins] text-2xl font-bold text-[#2F327D]'>App in development</h3>
    <p className='mt-3 font-[Poppins] text-[15px] leading-relaxed text-[#696984]'>
      Our {platform} app is still being built and will be available soon. Until then, you can use
      TOTC right in your browser.
    </p>
    <button
      type='button'
      onClick={onClose}
      className='mt-7 h-12 w-full cursor-pointer rounded-full bg-[#49BBBD] font-[Poppins] text-lg font-medium text-white transition-colors hover:bg-[#3EA5A6] sm:w-48'
    >
      Got it
    </button>
  </ModalShell>
);
