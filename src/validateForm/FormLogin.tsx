import { useForm, type SubmitHandler } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { ToggleLogin } from '../StoreOpen/ToggleWindow';
import { Stagger, Item, Appear, press } from '../components/RevealAnimation';
import { useLogin } from '../hooks/useAuth';
import { useToggleWindow } from '../store/Window';
import { useEffect, useState } from 'react';
import { PasswordInput } from './PasswordInput';

type FormData = {
  email: string;
  password: string;
};

export const schem = yup
  .object({
    email: yup.string().required('This field is required').email('Invalid email'),
    password: yup.string().required('This field is required'),
  })
  .required();

export default function FormLogin() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: yupResolver(schem) });

  const { mutate, isPending, error } = useLogin();
  const { closeWindow } = useToggleWindow();
  const [remember, setRemember] = useState(true);

  const onSubmit: SubmitHandler<FormData> = (data) => {
    mutate(
      { ...data, remember },
      {
        onSuccess: () => {
          reset();
          closeWindow();
        },
      },
    );
  };

  useEffect(() => {
    reset();
  }, [reset]);

  return (
    <>
      <Stagger
        as='form'
        trigger='load'
        stagger={0.08}
        onSubmit={handleSubmit(onSubmit)}
        className='mx-auto flex w-full max-w-[420px] flex-col items-center px-4 sm:items-stretch sm:px-0'
      >
        <Item
          as='h1'
          variant='up'
          className='mt-1 w-full text-center font-[Poppins] text-2xl font-bold text-[#2F327D]'
        >
          Welcome to TOTC..!
        </Item>
        <Item as='div' variant='up' className='mt-4 flex w-full justify-center'>
          <ToggleLogin />
        </Item>
        <Item
          as='p'
          variant='up'
          className='mt-4 w-full text-center font-[Poppins] text-sm leading-relaxed text-[#696984]'
        >
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </Item>
        <Item as='div' variant='up' className='mt-6 flex w-full flex-col gap-1.5 text-left'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <h5 className='font-medium text-[15px] text-[#2F327D]'>Email Address:</h5>
            {errors.email && (
              <p className='font-[Poppins] text-xs text-[red]'>{errors.email.message}</p>
            )}
          </div>
          <input
            id='email'
            type='email'
            {...register('email')}
            placeholder='Enter your Email Address'
            className='h-[54px] w-full rounded-full border border-[#49BBBD] px-6 text-[15px] outline-none transition-colors focus:border-[#3EA5A6]'
          />
        </Item>
        <Item as='div' variant='up' className='mt-4 flex w-full flex-col gap-1.5 text-left'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <h5 className='font-medium text-[15px] text-[#2F327D]'>Password</h5>
            {errors.password && (
              <p className='max-w-[250px] text-right font-[Poppins] text-xs text-[red]'>
                {errors.password.message}
              </p>
            )}
          </div>
          <PasswordInput
            registration={register('password')}
            placeholder='Enter your password'
            className='h-[54px] w-full rounded-full border border-[#49BBBD] px-6 text-[15px] outline-none transition-colors focus:border-[#3EA5A6]'
          />
        </Item>
        <Item
          as='div'
          variant='up'
          className='my-6 flex w-full flex-wrap items-center justify-between gap-2 font-[Poppins] text-sm'
        >
          <label className='flex cursor-pointer select-none items-center gap-2'>
            <input
              type='checkbox'
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className='h-4 w-4 cursor-pointer accent-[#49BBBD]'
            />
            Remember me
          </label>
          <a href='#' className='text-[#49BBBD] hover:underline'>
            Forgot password?
          </a>
        </Item>
        <Appear as='div' variant='up' className='flex w-full flex-col sm:items-end'>
          {error && (
            <Item
              as='p'
              variant='up'
              className='mb-3 w-full text-center font-[Poppins] text-sm text-[red]'
            >
              {error.message}
            </Item>
          )}
          <Item
            as='button'
            type='submit'
            disabled={isPending}
            {...press.button}
            className='h-12 w-full cursor-pointer rounded-full bg-[#49BBBD] font-[Poppins] text-lg font-medium text-white shadow-md transition-colors hover:bg-[#3EA5A6] sm:w-[180px] disabled:opacity-60'
          >
            {isPending ? 'Logging in...' : 'Login'}
          </Item>
        </Appear>
      </Stagger>
    </>
  );
}
