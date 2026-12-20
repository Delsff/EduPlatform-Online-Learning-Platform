import { Appear, Item, press } from '../../RevealAnimation';
import { StudentModal } from '../../Modal/StudentModal';
import { MyClasses } from './MyClasses';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/useAuthStore';
import { useToggleWindow } from '../../../store/Window';
import { useTotcModalStore } from '../../../store/useTotcModalStore';

export const WhatIsTotcSection: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { openWindow } = useToggleWindow();
  const openModal = useTotcModalStore((s) => s.open);

  const handleStartClass = () => (user ? navigate('/classes/new') : openWindow('login'));

  return (
    <>
      <Appear as='div' variant='up' className='mx-auto mt-20 flex max-w-[1300px] flex-col lg:mt-32'>
        <h1 className='flex flex-wrap justify-center gap-3 text-center text-3xl font-bold text-[#2F327D] lg:text-4xl'>
          <span className='text-[#49BBBD]'>What is</span> TOTC?
        </h1>
        <p className='mt-4 text-center font-[Poppins] text-lg font-normal text-[#696984] lg:text-2xl'>
          TOTC is a platform that allows educators to create online classes whereby they can store
          the course materials online; manage assignments, quizzes and exams; monitor due dates;
          grade results and provide students with feedback all in one place.
        </p>
        <div className='mt-10 flex flex-wrap justify-center gap-8'>
          <div
            style={{ backgroundImage: 'url(/imgMain/Group5.png)' }}
            className='h-[300px] w-full max-w-[600px] rounded-2xl bg-cover bg-center bg-no-repeat text-center lg:h-[403px]'
          >
            <div className='mt-24 flex flex-col justify-center gap-5 lg:mt-32'>
              <h1 className='font-[Poppins] text-2xl font-semibold text-white lg:text-3xl'>
                FOR INSTRUCTORS
              </h1>
              <Item
                as='button'
                type='button'
                {...press.button}
                onClick={handleStartClass}
                className='m-auto h-14 w-56 cursor-pointer rounded-full border border-white font-[Poppins] text-lg font-medium text-white transition-colors hover:bg-black/20  lg:h-20 lg:w-72 lg:text-xl'
              >
                Start a class today
              </Item>
            </div>
          </div>
          <div
            style={{ backgroundImage: 'url(/imgMain/Group6.png)' }}
            className='h-[300px] w-full max-w-[600px] rounded-2xl bg-cover bg-center bg-no-repeat text-center lg:h-[403px]'
          >
            <div className='mt-24 flex flex-col justify-center gap-5 lg:mt-32'>
              <h1 className='font-[Poppins] text-2xl font-semibold text-white lg:text-3xl'>
                FOR STUDENTS
              </h1>
              <Item
                as='button'
                type='button'
                {...press.button}
                onClick={() => openModal('student')}
                className='m-auto h-14 w-56 cursor-pointer rounded-full bg-[#23BDEEE5] font-[Poppins] text-lg font-medium text-white transition-colors hover:bg-[#1A9FC4E5] lg:h-20 lg:w-72 lg:text-xl'
              >
                Enter access code
              </Item>
            </div>
          </div>
        </div>
      </Appear>
      <MyClasses />
      <div className='pb-20' />
      <StudentModal />
    </>
  );
};
