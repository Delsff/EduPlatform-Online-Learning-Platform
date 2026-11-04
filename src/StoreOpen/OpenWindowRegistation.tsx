import { useToggleWindow } from '../store/Window';
import FormRegistr from '../validateForm/FormRegistr';
import { ModalShell } from '../componenths/Modal/ModalShell';
type ButtonProps = {
  variant?: 'light' | 'dark';
};

export const CloseWindowRegistr = () => {
  const { isOpen, activeForms, closeWindow } = useToggleWindow();

  return (
    <ModalShell
      open={isOpen && activeForms === 'registr'}
      onClose={closeWindow}
      className='relative flex max-h-[90vh] w-full max-w-[1100px] flex-col items-center justify-between overflow-y-auto rounded-2xl bg-white p-6 pt-16 shadow-2xl sm:p-10 lg:flex-row lg:p-12'
    >
      <div className='hidden w-1/2 items-center justify-center pr-6 lg:flex'>
        <img
          src='/imgMain/Group7.png'
          alt=''
          className='h-auto max-h-[450px] max-w-full object-contain'
        />
      </div>
      <div className='flex w-full items-center justify-center py-4 lg:w-1/2'>
        <FormRegistr />
      </div>
      <button
        type='button'
        onClick={closeWindow}
        className='absolute right-4 top-4 cursor-pointer rounded-full bg-gray-50 px-4 py-2 font-[Poppins] text-[15px] font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-red-500'
      >
        Close
      </button>
    </ModalShell>
  );
};
export const OpenWindowStoreRegistr = ({ variant = 'dark' }: ButtonProps) => {
  const { openWindow } = useToggleWindow();
  return (
    <div>
      <button
        onClick={() => openWindow('registr')}
        className={`font-[Poppins] cursor-pointer text-[17px] font-medium w-[130px] h-[42px] 
          rounded-full transition-all duration-200 hover:scale-105 active:scale-95 border ${
            variant === 'light'
              ? 'text-white bg-[#49BBBD] hover:bg-[#3b999b] border-transparent shadow-sm'
              : 'text-white bg-[#FFFFFF4D] hover:bg-[#3d9da0] border-transparent'
          }`}
      >
        Sign Up
      </button>
    </div>
  );
};
