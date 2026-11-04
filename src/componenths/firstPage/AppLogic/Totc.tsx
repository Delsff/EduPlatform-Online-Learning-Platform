import { useState } from 'react';
import { Appear, Item, press } from '../../RevealAnimation';

export const WhatIsTotcSection: React.FC = () => {
  const [isInstructorModalOpen, setIsInstructorModalOpen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const handleJoinClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessCode.trim()) return;
    alert(`Joining a class using a code: ${accessCode}`);
    setAccessCode('');
    setIsStudentModalOpen(false);
  };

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
                onClick={() => setIsInstructorModalOpen(true)}
                className='m-auto h-14 w-56 cursor-pointer rounded-full border border-white font-[Poppins] text-lg font-medium text-white transition hover:bg-black/20 lg:h-20 lg:w-72 lg:text-xl'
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
                onClick={() => setIsStudentModalOpen(true)}
                className='m-auto h-14 w-56 cursor-pointer rounded-full bg-[#23BDEEE5] font-[Poppins] text-lg font-medium text-white transition hover:bg-[#1A9FC4E5] lg:h-20 lg:w-72 lg:text-xl'
              >
                Enter access code
              </Item>
            </div>
          </div>
        </div>
      </Appear>
      {isInstructorModalOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4'>
          <div className='w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl text-left'>
            <h3 className='text-2xl font-bold text-[#2F327D] mb-2'>Create Your Classroom</h3>
            <p className='text-[#696984] text-sm mb-6'>
              Set up your profile and start publishing courses and live sessions in minutes.
            </p>
            <div className='flex justify-end gap-3'>
              <button
                type='button'
                onClick={() => setIsInstructorModalOpen(false)}
                className='px-5 py-2.5 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer'
              >
                Cancel
              </button>
              <button
                type='button'
                onClick={() => {
                  alert('Moving on to class creation...');
                  setIsInstructorModalOpen(false);
                }}
                className='px-5 py-2.5 rounded-full bg-[#49BBBD] text-white font-medium hover:bg-[#38999A] transition cursor-pointer'
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
      {isStudentModalOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4'>
          <div className='w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl text-left'>
            <h3 className='text-2xl font-bold text-[#2F327D] mb-2'>Enter Access Code</h3>
            <p className='text-[#696984] text-sm mb-4'>
              Type the code provided by your instructor to join the live virtual classroom.
            </p>
            <form onSubmit={handleJoinClass} className='flex flex-col gap-4'>
              <input
                type='text'
                placeholder='e.g., TOTC-8492'
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                className='w-full h-12 px-4 rounded-xl border border-gray-300 outline-none focus:border-[#49BBBD] transition font-medium text-gray-800'
                autoFocus
              />
              <div className='flex justify-end gap-3 mt-2'>
                <button
                  type='button'
                  onClick={() => setIsStudentModalOpen(false)}
                  className='px-5 py-2.5 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  className='px-5 py-2.5 rounded-full bg-[#23BDEEE5] text-white font-medium hover:bg-[#1A9FC4] transition cursor-pointer'
                >
                  Join Class
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
