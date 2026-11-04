import { type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { variantMap, type VariantName } from './animations';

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

type StaggerProps = BaseProps & {
  trigger?: 'view' | 'load';
  amount?: number;
  once?: boolean;
  stagger?: number;
  delay?: number;
} & HTMLMotionProps<'div'>;

export const Stagger = ({
  children,
  className,
  as = 'div',
  trigger = 'view',
  amount = 0.2,
  once = true,
  stagger = 0.12,
  delay = 0.2,
  ...rest
}: StaggerProps) => {
  const Tag = (motion as Record<string, any>)[as];
  const variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  return trigger === 'load' ? (
    <Tag variants={variants} initial='hidden' animate='show' className={className} {...rest}>
      {children}
    </Tag>
  ) : (
    <Tag
      variants={variants}
      initial='hidden'
      whileInView='show'
      viewport={{ once, amount }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
};

type ItemProps = BaseProps & {
  variant?: VariantName;
} & HTMLMotionProps<any>;

export const Item = ({ children, className, as = 'div', variant = 'up', ...rest }: ItemProps) => {
  const Tag = (motion as Record<string, any>)[as];
  return (
    <Tag variants={variantMap[variant]} className={className} {...rest}>
      {children}
    </Tag>
  );
};

type AppearProps = BaseProps & {
  variant?: VariantName;
  trigger?: 'view' | 'load';
  amount?: number;
  delay?: number;
} & HTMLMotionProps<any>;

export const Appear = ({
  children,
  className,
  as = 'div',
  variant = 'up',
  trigger = 'view',
  amount = 0.2,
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
  return trigger === 'load' ? (
    <Tag {...shared} animate='show'>
      {children}
    </Tag>
  ) : (
    <Tag {...shared} whileInView='show' viewport={{ once: true, amount }}>
      {children}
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
    animate={{ opacity: 1, x: 0, y: 0 }}
    transition={{ duration: 0.6, ease: 'easeOut', delay }}
    className={className}
  />
);

export const press = {
  button: { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } },
  icon: { whileHover: { scale: 1.1 }, whileTap: { scale: 0.9 } },
  card: { whileHover: { y: -4 } },
} as const;
