import { ReactNode } from 'react';
import styles from './fade-out-animation.css';
import { toClassNames } from '../../../lib/others/other-utils';

export const FadeOutAnimation = ({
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
        styles.fadeOutAnimation,
      ])}
      onAnimationStart={onAnimationStart}
      onAnimationEnd={onAnimationComplete}
    >
      {children}
    </div>
  );
};
