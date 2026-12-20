import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navbar } from '../Navbar/Navbar';
import { Stagger, Item, press } from '../RevealAnimation';
import { useToggleWindow } from '../../store/Window';
import { motion } from 'motion/react';

type Billing = 'monthly' | 'yearly';

type Plan = {
  id: string;
  name: string;
  monthly: number;
  unit: string;
  icon: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const YEARLY_DISCOUNT = 0.2;

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 0,
    unit: 'forever',
    icon: '/imgThreePage/icon.png',
    features: [
      'Components-driven system',
      'Sales-boosting landing pages',
      'Awesome Feather icons pack',
    ],
    cta: 'Try for free',
  },
  {
    id: 'individual',
    name: '👤 Individual',
    monthly: 24,
    unit: 'month',
    icon: '/imgThreePage/goldIcon.png',
    features: [
      'Components-driven system',
      'Sales-boosting landing pages',
      'Awesome Feather icons pack',
      'Themed into 3 different styles',
      'Will help to learn Figma',
    ],
    cta: 'Regular license',
    featured: true,
  },
  {
    id: 'corporate',
    name: '👥 Corporate',
    monthly: 12,
    unit: 'editor / month',
    icon: '/imgThreePage/blueIcon.png',
    features: [
      'Components-driven system',
      'Sales-boosting landing pages',
      'Awesome Feather icons pack',
      'Themed into 3 different styles',
    ],
    cta: 'Extended license',
  },
];

const priceFor = (plan: Plan, billing: Billing) =>
  billing === 'yearly' ? Math.round(plan.monthly * (1 - YEARLY_DISCOUNT)) : plan.monthly;

const BillingToggle = ({ value, onChange }: { value: Billing; onChange: (b: Billing) => void }) => (
  <div
    role='tablist'
    className='mx-auto mt-8 flex w-fit items-center gap-1 rounded-full bg-[#bfd7f0] p-1'
  >
    {(['monthly', 'yearly'] as const).map((b) => (
      <button
        key={b}
        type='button'
        role='tab'
        aria-selected={value === b}
        onClick={() => onChange(b)}
        className={`relative cursor-pointer rounded-full px-6 py-2 font-[Poppins] text-[15px] font-medium transition-colors sm:text-[16px] ${value === b ? 'text-white' : 'text-[#2F327D]'}`}
      >
        {value === b && (
          <motion.span
            layoutId='billing-pill'
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className='absolute inset-0 -z-10 rounded-full bg-[#49BBBD]'
          />
        )}
        {b === 'monthly' ? 'Monthly' : 'Yearly'}
        {b === 'yearly' && <span className='ml-2 text-[12px] font-semibold opacity-80'>-20%</span>}
      </button>
    ))}
  </div>
);

const PlanCard = ({
  plan,
  billing,
  onSelect,
}: {
  plan: Plan;
  billing: Billing;
  onSelect: (plan: Plan) => void;
}) => {
  const price = priceFor(plan, billing);
  const isFree = plan.monthly === 0;
  return (
    <Item
      as='article'
      {...press.card}
      className={`mx-auto flex h-auto w-full max-w-[370px] flex-col rounded-lg p-5 md:h-[536px] md:max-w-none ${
        plan.featured ? 'shadow-xl md:p-5' : 'md:mt-5 md:p-3'
      }`}
    >
      <div className='flex items-center justify-between gap-2'>
        <h3 className='text-left text-[18px] font-bold text-[#49BBBD] sm:text-[20px]'>
          {plan.name}
        </h3>
        {plan.featured && (
          <span className='rounded-xl border-2 border-[#6C5CE7] px-3 py-1 text-[13px] font-bold tracking-widest text-[#2F327D] sm:text-[14px]'>
            BEST!
          </span>
        )}
      </div>
      <p className='mt-5 flex items-baseline gap-2 text-[18px] font-semibold text-[#2F327D] sm:text-[20px]'>
        <span className='relative inline-flex h-14 items-center overflow-hidden text-[36px] font-bold sm:text-[48px]'>
          <AnimatePresence mode='popLayout' initial={false}>
            <motion.span
              key={`${billing}-${price}`}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {isFree ? 'Free' : `$${price}`}
            </motion.span>
          </AnimatePresence>
        </span>
        <span>/ {plan.unit}</span>
      </p>
      {!isFree && billing === 'yearly' && (
        <p className='mt-1 text-[14px] text-[#696984]'>Billed ${price * 12} per year</p>
      )}
      <ul className='mt-8 flex flex-col gap-4 sm:mt-10 sm:gap-5'>
        {plan.features.map((f) => (
          <li key={f} className='flex items-center gap-4 sm:gap-5'>
            <img src={plan.icon} alt='' className='h-5 w-5 shrink-0' />
            <span className='text-[16px] text-[#2F327D] sm:text-[18px]'>{f}</span>
          </li>
        ))}
      </ul>
      <motion.button
        type='button'
        {...press.button}
        onClick={() => onSelect(plan)}
        className={`mx-auto mt-auto h-[60px] w-full max-w-[306px] cursor-pointer rounded-lg border text-[18px] transition-colors sm:h-[70px] sm:text-[20px] ${plan.featured ? 'border-[#49BBBD] bg-[#49BBBD] text-white hover:bg-[#3d989a]' : 'border-[#aba3a3] text-[#49BBBD] hover:bg-[#d6d4d4]'}`}
      >
        {plan.cta}
      </motion.button>
    </Item>
  );
};

export const CareersHeader = () => {
  const [billing, setBilling] = useState<Billing>('monthly');
  const { openWindow } = useToggleWindow();
  const handleSelect = (_plan: Plan) => openWindow('registr');
  return (
    <header className='relative z-50 mx-auto h-auto w-full max-w-[1440px] bg-white px-4 sm:px-6 lg:px-8'>
      <Navbar variant='light' />
      <Stagger trigger='load' stagger={0.1} delay={0.1} className='pb-12'>
        <Item
          as='h1'
          className='mt-12 px-4 text-center font-[Poppins] text-[32px] font-bold text-[#49BBBD] sm:mt-16 sm:text-[40px] lg:mt-20 lg:text-[50px]'
        >
          Affordable pricing
        </Item>
        <Item
          as='p'
          className='mx-auto mt-4 max-w-xl px-4 text-center font-[Poppins] text-[16px] text-[#696984] sm:text-[18px]'
        >
          Choose a plan that fits your goals. Start for free and upgrade whenever you need more
          tools, styles and team features.
        </Item>
        <Item>
          <BillingToggle value={billing} onChange={setBilling} />
        </Item>
      </Stagger>
      <Stagger
        trigger='load'
        stagger={0.15}
        delay={0.4}
        className='mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 px-4 pb-10 sm:px-8 md:grid-cols-3 lg:gap-6 lg:px-0'
      >
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} billing={billing} onSelect={handleSelect} />
        ))}
      </Stagger>
    </header>
  );
};
