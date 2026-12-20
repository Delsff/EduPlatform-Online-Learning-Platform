import { useForm, type SubmitHandler } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Appear, Item, press } from '../RevealAnimation';

type FooterData = {
  email: string;
};

export const schem = yup
  .object({
    email: yup.string().required('This field is required').email('invalid data'),
  })
  .required();

export const FooterEmail: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FooterData>({
    resolver: yupResolver(schem),
  });

  const onSubmit: SubmitHandler<FooterData> = (data) => {
    console.log(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='mx-auto flex w-full max-w-[600px] flex-col items-center justify-center gap-4 px-4 pt-8 sm:flex-row'
    >
      <div className='relative flex w-full flex-col pb-6 sm:w-auto sm:pb-0'>
        <input
          type='email'
          {...register('email')}
          placeholder='Your Email'
          className='h-[60px] w-full rounded-full border border-[#83839A] bg-transparent pl-6 font-semibold text-white caret-white outline-none transition-colors placeholder:font-[Poppins] placeholder:text-[#83839A] focus:border-[#49BBBD] sm:w-[350px]'
        />
        {errors.email && (
          <p className='absolute bottom-0 left-4 text-sm text-red-500 sm:top-[62px] sm:bottom-auto'>
            {errors.email.message}
          </p>
        )}
      </div>
      <Item
        as='button'
        type='submit'
        {...press.button}
        className='h-[60px] w-full shrink-0 cursor-pointer rounded-full bg-[#49BBBD] font-[Poppins] text-[19px] font-medium text-white transition-colors hover:bg-[#38999A] sm:w-40'
      >
        Subscribe
      </Item>
    </form>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className='mt-12 h-auto w-full bg-[#252641] py-12 text-center md:py-16'>
      <Appear
        as='div'
        variant='up'
        className='mx-auto flex max-w-[1520px] flex-col gap-8 px-4 md:gap-12'
      >
        <div className='flex flex-wrap items-center justify-center gap-4 sm:gap-6'>
          <img src='/imgHeader/logo.png' alt='logo' className='h-8 object-contain sm:h-10' />
          <div className='hidden h-8 w-1px bg-[#626381] sm:block' />
          <p className='text-left font-[Poppins] text-base font-semibold leading-tight text-white sm:text-xl'>
            Virtual Class <br /> for Zoom
          </p>
        </div>
        <div className='flex flex-col gap-2'>
          <p className='font-[Poppins] text-xl font-semibold text-[#B2B3CF] md:text-2xl'>
            Subscribe to get our Newsletter
          </p>
          <FooterEmail />
        </div>
        <div className='mt-4 flex flex-col items-center justify-center gap-3 border-t border-gray-700/30 pt-6'>
          <p className='font-[Poppins] text-sm font-medium leading-relaxed text-[#626381] transition-colors hover:text-gray-400 md:text-lg'>
            <a href='#'>Careers | Privacy Policy | Terms & Conditions</a>
          </p>
          <p className='font-[Poppins] text-sm font-medium text-[#626381] md:text-lg'>
            © 2026 Class Technologies Inc.
          </p>
        </div>
      </Appear>
    </footer>
  );
};
