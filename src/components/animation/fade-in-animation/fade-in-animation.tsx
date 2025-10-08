import { ReactNode } from 'react';
import { toClassNames } from '../../../lib/others/other-utils';
import styles from './fade-in-animation.css';

export const FadeInAnimation = ({
  className,
  onAnimationStart,
  onAnimationComplete,

  children,
}: {
  className?: string;
  onAnimationStart?: () => void;
  onAnimationComplete?: () => void;

  children: ReactNode;
}) => {
  return (
    <div
      className={toClassNames([
        className,
        styles.fadeInAnimation,
      ])}
      onAnimationStart={onAnimationStart}
      onAnimationEnd={onAnimationComplete}
    >
      {children}
    </div>
  );
};
