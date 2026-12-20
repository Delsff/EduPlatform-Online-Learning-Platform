import { useForm, type SubmitHandler } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react';
import { ToggleRegistr } from '../StoreOpen/ToggleWindow';
import { Stagger, Item, Appear, press } from '../components/RevealAnimation';
import { useRegister } from '../hooks/useAuth';
import { useToggleWindow } from '../store/Window';
import { PasswordInput } from './PasswordInput';

type FormDataRegistr = {
  email: string;
  name: string;
  password: string;
};

export const schem = yup
  .object({
    email: yup.string().required('This field is required').email('Invalid email'),
    name: yup
      .string()
      .required('This field is required')
      .min(4, 'The name must be at least 4 letters'),
    password: yup
      .string()
      .required('This field is required')
      .min(8, 'The password must be at least 8 characters')
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
      ),
  })
  .required();

export default function FormRegistr() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormDataRegistr>({ resolver: yupResolver(schem) });

  const { mutate, isPending, error } = useRegister();
  const { closeWindow } = useToggleWindow();
  const [remember, setRemember] = useState(true);
  const onSubmit: SubmitHandler<FormDataRegistr> = (data) => {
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
          className='w-full text-center font-[Poppins] text-2xl font-bold text-[#2F327D]'
        >
          Welcome to TOTC..!
        </Item>
        <Item as='div' variant='up' className='mt-4 flex w-full justify-center'>
          <ToggleRegistr />
        </Item>
        <Item
          as='p'
          variant='up'
          className='mt-4 w-full text-center font-[Poppins] text-sm leading-relaxed text-[#696984]'
        >
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </Item>
        <Item as='div' variant='up' className='mt-5 flex w-full flex-col gap-1.5 text-left'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <h5 className='font-medium text-[15px] text-[#2F327D]'>Email Address:</h5>
            {errors.email && (
              <p className='font-[Poppins] text-xs text-[red]'>{errors.email.message}</p>
            )}
          </div>
          <input
            type='email'
            {...register('email')}
            placeholder='Enter your Email Address'
            className='h-12 w-full rounded-full border border-[#49BBBD] px-6 text-[15px] outline-none transition-colors focus:border-[#3EA5A6]'
          />
        </Item>
        <Item as='div' variant='up' className='mt-4 flex w-full flex-col gap-1.5 text-left'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <h5 className='font-medium text-[15px] text-[#2F327D]'>User Name:</h5>
            {errors.name && (
              <p className='font-[Poppins] text-xs text-[red]'>{errors.name.message}</p>
            )}
          </div>
          <input
            id='name'
            type='text'
            {...register('name')}
            placeholder='Enter your User Name'
            className='h-12 w-full rounded-full border border-[#49BBBD] px-6 text-[15px] outline-none transition-colors focus:border-[#3EA5A6]'
          />
        </Item>
        <Item as='div' variant='up' className='mt-4 flex w-full flex-col gap-1.5 text-left'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <h5 className='font-medium text-[15px] text-[#2F327D]'>Password:</h5>
            {errors.password && (
              <p className='max-w-[250px] text-right font-[Poppins] text-xs text-[red]'>
                {errors.password.message}
              </p>
            )}
          </div>
          <PasswordInput
            registration={register('password')}
            placeholder='Enter your password'
            className='h-12 w-full rounded-full border border-[#49BBBD] px-6 text-[15px] outline-none transition-colors focus:border-[#3EA5A6]'
          />
        </Item>
        <Item
          as='div'
          variant='up'
          className='my-5 flex w-full flex-wrap items-center justify-between gap-2 font-[Poppins] text-sm'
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
            {...press.button}
            disabled={isPending}
            className='h-12 w-full cursor-pointer rounded-full bg-[#49BBBD] font-[Poppins] text-lg font-medium text-white shadow-md transition-colors hover:bg-[#3EA5A6] sm:w-[180px] disabled:opacity-60'
          >
            {isPending ? 'Registering...' : 'Register'}
          </Item>
        </Appear>
      </Stagger>
    </>
  );
}
