import { Stagger, Item, Appear, press } from '../RevealAnimation';
import { WhatIsTotcSection } from './AppLogic/Totc';
import { useState } from 'react';

export const FirstMain: React.FC = () => {
  const [showMore, setShowMore] = useState(false);
  return (
    <Stagger
      as='div'
      className='mx-auto w-full max-w-[1550px] overflow-x-hidden px-4 pb-16 sm:px-6 lg:px-10'
    >
      <Item as='div' variant='up' className='mt-12 flex flex-col items-center text-center lg:mt-20'>
        <h1 className='text-3xl font-bold lg:text-5xl'>Our Success</h1>
        <p className='mt-3 max-w-2xl text-base font-normal text-[#696984] lg:text-lg'>
          Ornare id fames interdum porttitor nulla turpis etiam. Diam vitae sollicitudin at nec nam
          et pharetra gravida. Adipiscing a quis ultrices eu ornare tristique vel nisl orci.
        </p>
      </Item>
      <Stagger
        as='div'
        stagger={0.08}
        className='mt-10 flex flex-wrap items-center justify-center gap-5 lg:mt-14 lg:gap-10'
      >
        <Item
          as='img'
          variant='scale'
          src='/imgMain/Frame1.png'
          alt='img'
          className='h-12 lg:h-auto'
        />
        <Item
          as='img'
          variant='scale'
          src='/imgMain/Frame2.png'
          alt='img'
          className='h-12 lg:h-auto'
        />
        <Item
          as='img'
          variant='scale'
          src='/imgMain/Frame3.png'
          alt='img'
          className='h-12 lg:h-auto'
        />
        <Item
          as='img'
          variant='scale'
          src='/imgMain/Frame4.png'
          alt='img'
          className='h-12 lg:h-auto'
        />
        <Item
          as='img'
          variant='scale'
          src='/imgMain/Frame5.png'
          alt='img'
          className='h-12 lg:h-auto'
        />
      </Stagger>
      <Item as='div' variant='up' className='mt-16 flex flex-col items-center text-center lg:mt-24'>
        <h1 className='flex flex-wrap justify-center gap-3 text-3xl font-bold text-[#49BBBD] lg:text-4xl'>
          <span className='text-[#2F327D]'>All-In-One</span>
          Cloud Software.
        </h1>
        <p className='mt-4 max-w-3xl font-[Poppins] text-lg font-normal text-[#696984] lg:text-2xl'>
          TOTC is one powerful online software suite that combines all the tools needed to run a
          successful school or office.
        </p>
      </Item>
      <Stagger
        as='div'
        stagger={0.15}
        className='mx-auto mt-12 flex flex-wrap justify-center gap-8 px-4 lg:mt-16'
      >
        <Item
          as='div'
          variant='up'
          {...press.card}
          className='relative mt-6 w-full max-w-[450px] min-h-[380px] rounded-lg bg-white px-6 pt-24 pb-8 text-center shadow-xl'
        >
          <img
            src='/imgMain/Group1.png'
            alt='Online Billing'
            className='absolute top-0 left-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 object-contain'
          />
          <h2 className='text-xl font-medium text-[#2F327D] lg:text-2xl'>
            Online Billing,
            <br /> Invoicing, & Contracts
          </h2>
          <p className='mt-5 text-base font-normal text-[#696984] lg:text-lg'>
            Simple and secure control of your organization's financial and legal transaction. Send
            customized invoices and contracts
          </p>
        </Item>
        <Item
          as='div'
          variant='up'
          {...press.card}
          className='relative mt-6 w-full max-w-[450px] min-h-[380px] rounded-lg bg-white px-6 pt-24 pb-8 text-center shadow-xl'
        >
          <img
            src='/imgMain/Group2.png'
            alt='Easy Scheduling'
            className='absolute top-0 left-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 object-contain'
          />
          <h2 className='text-xl font-medium text-[#2F327D] lg:text-2xl'>
            Easy Scheduling &<br /> Attendance Tracking
          </h2>
          <p className='mt-5 text-base font-normal text-[#696984] lg:text-lg'>
            Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed
            records of student attendance
          </p>
        </Item>
        <Item
          as='div'
          variant='up'
          {...press.card}
          className='relative mt-6 w-full max-w-[450px] min-h-[380px] rounded-lg bg-white px-6 pt-24 pb-8 text-center shadow-xl'
        >
          <img
            src='/imgMain/Group3.png'
            alt='Customer Tracking'
            className='absolute top-0 left-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 object-contain'
          />
          <h2 className='text-xl font-medium text-[#2F327D] lg:text-2xl'>Customer Tracking</h2>
          <p className='mt-5 text-base font-normal text-[#696984] lg:text-lg'>
            Automate and track emails to individuals or groups. Skilline's built-in system helps
            organize your organization
          </p>
        </Item>
      </Stagger>
      <WhatIsTotcSection />
      <Appear
        as='div'
        variant='up'
        className='mx-auto mt-20 flex max-w-[1450px] flex-wrap items-center justify-between gap-12 px-4 lg:mt-32'
      >
        <div className='max-w-[600px]'>
          <div style={{ backgroundImage: 'url(/imgMain/Ellipse.png)' }} className='bg-no-repeat'>
            <p className='text-left font-[Poppins] text-2xl font-medium text-[#2F327D] lg:text-3xl'>
              Everything you can do in a physical classroom,
              <span className='text-[#49BBBD]'> you can do with TOTC</span>
            </p>
            <p className='mt-4 text-left font-[Poppins] text-lg font-normal text-[#696984] lg:text-xl'>
              TOTC's school management software helps traditional and online schools manage
              scheduling, attendance, payments and virtual classrooms all in one secure cloud-based
              system.
            </p>
          </div>
        </div>
        <div className='relative h-[350px] w-full max-w-[650px] rounded-2xl lg:h-[400px]'>
          <img
            src='/imgMain/RectangleBlue.png'
            alt='img'
            className='absolute z-0 h-24 w-24 lg:h-36 lg:w-36'
          />
          <img
            src='/imgMain/Rectangle30.png'
            alt='img'
            className='absolute right-0 bottom-0 z-0 h-24 w-24 lg:h-36 lg:w-36'
          />
          <img
            src='/imgMain/confident-teacher-explaining-lesson-pupils.png'
            alt='img'
            className='relative z-10 mx-auto mt-3 h-[93%] w-[93%] rounded-xl object-cover'
          />
          <Item
            as='button'
            type='button'
            {...press.icon}
            className='absolute top-[40%] left-[45%] z-25 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-white shadow-md transition hover:bg-[#3d9da0]'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='#3B82F6'
              viewBox='0 0 24 24'
              className='h-8 w-8'
            >
              <path d='M8 5v14l11-7z' />
            </svg>
          </Item>
        </div>
      </Appear>
      <Appear
        as='div'
        variant='up'
        className='mx-auto mt-20 flex flex-col items-center text-center lg:mt-32'
      >
        <h1 className='font-[Poppins] text-3xl font-bold text-[#2F327D] lg:text-4xl'>
          Our <span className='text-[#49BBBD]'>Features</span>
        </h1>
        <p className='mt-4 font-[Poppins] text-lg font-normal text-[#696984] lg:text-2xl'>
          This very extraordinary feature, can make learning activities more efficient
        </p>
      </Appear>
      <Appear
        as='div'
        variant='up'
        className='mx-auto mt-16 flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-10 lg:mt-24'
      >
        <div className='relative h-[400px] w-full max-w-[700px] lg:h-[550px]'>
          <img
            src='/imgMain/Group71.png'
            alt='img'
            className='absolute top-10 left-0 z-10 max-w-full'
          />
          <img
            src='/imgMain/Ellipse.png'
            alt='img'
            className='absolute top-0 left-5 z-0 w-24 lg:w-36'
          />
          <img src='/imgMain/EllipseBlue.png' alt='img' className='absolute top-0 left-44' />
          <img
            src='/imgMain/EllipsePurple.png'
            alt='img'
            className='absolute right-12 bottom-24 z-0'
          />
          <img src='/imgMain/EllipseRed.png' alt='img' className='absolute bottom-0 left-72' />
        </div>
        <div className='flex w-full max-w-[650px] flex-col justify-center'>
          <p className='text-left font-[Poppins] text-2xl font-bold leading-tight text-[#2F327D] lg:text-3xl'>
            A <span className='text-[#49BBBD]'>user interface</span> designed for the classroom
          </p>
          <div className='mt-6 flex flex-col gap-6 lg:gap-8'>
            <div className='flex items-start gap-6'>
              <img src='/imgMain/First.png' alt='img' className='mt-1 h-6 w-6 shrink-0' />
              <p className='text-left font-[Poppins] text-lg font-normal text-[#696984] lg:text-xl'>
                Teachers don't get lost in the grid view and have a dedicated Podium space.
              </p>
            </div>
            <div className='flex items-start gap-6'>
              <img src='/imgMain/Two.png' alt='img' className='mt-1 h-6 w-6 shrink-0' />
              <p className='text-left font-[Poppins] text-lg font-normal text-[#696984] lg:text-xl'>
                TA's and presenters can be moved to the front of the class.
              </p>
            </div>
            <div className='flex items-start gap-6'>
              <img src='/imgMain/userss.png' alt='img' className='mt-1 h-6 w-6 shrink-0' />
              <p className='text-left font-[Poppins] text-lg font-normal text-[#696984] lg:text-xl'>
                Teachers can easily see all students and class data at one time.
              </p>
            </div>
          </div>
        </div>
      </Appear>
      <Appear
        as='div'
        variant='up'
        className='mx-auto mt-16 flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-10 lg:mt-24'
      >
        <div className='w-full max-w-[700px]'>
          <h1 className='text-left font-[Poppins] text-2xl font-semibold leading-tight text-[#2F327D] lg:text-3xl'>
            <span className='text-[#49BBBD]'>Tools</span> For Teachers And Learners
          </h1>
          <p className='mt-4 text-left font-[Poppins] text-lg font-medium text-[#696984] lg:text-2xl'>
            Class has a dynamic set of teaching tools built to be deployed and used during class.
            Teachers can handout assignments in real-time for students to complete and submit.
          </p>
        </div>
        <img src='/imgMain/Group120.png' alt='img' className='w-full max-w-[650px]' />
      </Appear>
      <Appear
        as='div'
        variant='up'
        className='mx-auto mt-16 flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-10 lg:mt-24'
      >
        <img src='/imgMain/Group102.png' alt='img' className='w-full max-w-[650px]' />
        <div className='w-full max-w-[700px]'>
          <h1 className='text-left font-[Poppins] text-2xl font-semibold leading-tight text-[#2F327D] lg:text-4xl'>
            Assessments, <span className='text-[#49BBBD]'>Quizzes,</span> Tests
          </h1>
          <p className='mt-4 text-left font-[Poppins] text-lg font-medium text-[#696984] lg:text-2xl'>
            Easily launch live assignments, quizzes, and tests. Student results are automatically
            entered in the online gradebook.
          </p>
        </div>
      </Appear>
      <Appear
        as='div'
        variant='up'
        className='mx-auto mt-16 flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-10 lg:mt-24'
      >
        <div className='w-full max-w-[700px]'>
          <h1 className='text-left font-[Poppins] text-2xl font-semibold leading-tight text-[#2F327D] lg:text-4xl'>
            <span className='text-[#49BBBD]'>Class Management</span> Tools for Educators
          </h1>
          <p className='mt-4 text-left font-[Poppins] text-lg font-medium text-[#696984] lg:text-2xl'>
            Class provides tools to help run and manage the class such as Class Roster, Attendance,
            and more. With the Gradebook, teachers can review and grade tests and quizzes in
            real-time.
          </p>
        </div>
        <img src='/imgMain/Group412.png' alt='img' className='w-full max-w-[650px]' />
      </Appear>
      <Appear
        as='div'
        variant='up'
        className='mx-auto mt-16 flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-10 lg:mt-24'
      >
        <img src='/imgMain/Group124.png' alt='img' className='w-full max-w-[650px]' />
        <div className='w-full max-w-[700px]'>
          <h1 className='text-left font-[Poppins] text-2xl font-semibold leading-tight text-[#2F327D] lg:text-4xl'>
            One-on-One <span className='text-[#49BBBD]'>Discussions</span>
          </h1>
          <p className='mt-4 text-left font-[Poppins] text-lg font-medium text-[#696984] lg:text-2xl'>
            Teachers and teacher assistants can talk with students privately without leaving the
            Zoom environment.
          </p>
        </div>
      </Appear>
      {showMore && (
        <div className='flex flex-col gap-16 lg:gap-24 mt-16 lg:mt-24'>
          <Appear
            as='div'
            variant='up'
            className='mx-auto flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-10'
          >
            <div className='w-full max-w-[700px]'>
              <h1 className='text-left font-[Poppins] text-2xl font-semibold leading-tight text-[#2F327D] lg:text-4xl'>
                <span className='text-[#49BBBD]'>Real-Time</span> Student Analytics
              </h1>
              <p className='mt-4 text-left font-[Poppins] text-lg font-medium text-[#696984] lg:text-2xl'>
                Track engagement rates, participation scores, and individual learning progress with
                detailed visual charts updated live.
              </p>
            </div>
            <img src='/imgMain/Group120.png' alt='Analytics' className='w-full max-w-[650px]' />
          </Appear>
        </div>
      )}
      <Appear as='div' variant='up' className='mx-auto mt-16 flex justify-center lg:mt-20'>
        <Item
          as='button'
          type='button'
          {...press.button}
          onClick={() => setShowMore(!showMore)}
          className='h-14 w-56 cursor-pointer rounded-full border border-[#49BBBD] text-lg font-normal text-[#49BBBD] transition duration-300 hover:bg-gray-100 hover:text-[#38999A] lg:h-20 lg:w-72 lg:text-xl'
        >
          {showMore ? 'Show less' : 'See more features'}
        </Item>
      </Appear>
    </Stagger>
  );
};
