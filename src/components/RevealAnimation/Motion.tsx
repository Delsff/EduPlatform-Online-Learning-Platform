import { createContext, useContext, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { ease, variantMap, viewportOnce, type VariantName } from './animations';

type Tag =
  | 'div'
  | 'section'
  | 'article'
  | 'ul'
  | 'li'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'p'
  | 'span'
  | 'button'
  | 'img'
  | 'form'
  | 'header';

type BaseProps = {
  children?: ReactNode;
  className?: string;
  as?: Tag;
};

type Amount = 'some' | 'all' | number;

const InsideAppear = createContext(false);

type StaggerProps = BaseProps & {
  trigger?: 'view' | 'load';
  amount?: Amount;
  once?: boolean;
  stagger?: number;
  delay?: number;
} & HTMLMotionProps<'div'>;

export const Stagger = ({
  children,
  className,
  as = 'div',
  trigger = 'view',
  amount = viewportOnce.amount,
  once = true,
  stagger = 0.08,
  delay = 0.05,
  ...rest
}: StaggerProps) => {
  const Tag = (motion as Record<string, any>)[as];
  const variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const content = <InsideAppear.Provider value={false}>{children}</InsideAppear.Provider>;

  return trigger === 'load' ? (
    <Tag variants={variants} initial='hidden' animate='show' className={className} {...rest}>
      {content}
    </Tag>
  ) : (
    <Tag
      variants={variants}
      initial='hidden'
      whileInView='show'
      viewport={{ once, amount, margin: viewportOnce.margin }}
      className={className}
      {...rest}
    >
      {content}
    </Tag>
  );
};

type ItemProps = BaseProps & {
  variant?: VariantName;
} & HTMLMotionProps<any>;

export const Item = ({ children, className, as = 'div', variant = 'up', ...rest }: ItemProps) => {
  const Tag = (motion as Record<string, any>)[as];
  const insideAppear = useContext(InsideAppear);
  return (
    <Tag variants={variantMap[insideAppear ? 'none' : variant]} className={className} {...rest}>
      {children}
    </Tag>
  );
};

type AppearProps = BaseProps & {
  variant?: VariantName;
  trigger?: 'view' | 'load';
  amount?: Amount;
  delay?: number;
} & HTMLMotionProps<any>;

export const Appear = ({
  children,
  className,
  as = 'div',
  variant = 'up',
  trigger = 'view',
  amount = viewportOnce.amount,
  delay = 0,
  ...rest
}: AppearProps) => {
  const Tag = (motion as Record<string, any>)[as];
  const v = variantMap[variant];
  const shared = {
    variants: {
      hidden: v.hidden,
      show: { ...v.show, transition: { ...v.show.transition, delay } },
    },
    initial: 'hidden',
    className,
    ...rest,
  };
  const content = <InsideAppear.Provider value={true}>{children}</InsideAppear.Provider>;

  return trigger === 'load' ? (
    <Tag {...shared} animate='show'>
      {content}
    </Tag>
  ) : (
    <Tag
      {...shared}
      whileInView='show'
      viewport={{ once: true, amount, margin: viewportOnce.margin }}
    >
      {content}
    </Tag>
  );
};

export const FloatingImage = ({
  src,
  alt = '',
  className,
  delay = 0,
  fromX = 0,
  fromY = 0,
}: {
  src: string;
  alt?: string;
  className?: string;
  delay?: number;
  fromX?: number;
  fromY?: number;
}) => (
  <motion.img
    src={src}
    alt={alt}
    aria-hidden={alt === '' ? true : undefined}
    initial={{ opacity: 0, x: fromX, y: fromY }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.7, ease, delay }}
    className={className}
  />
);
