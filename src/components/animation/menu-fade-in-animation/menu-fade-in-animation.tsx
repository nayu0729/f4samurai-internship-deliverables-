import { ReactNode } from 'react';
import styles from './menu-fade-in-animation.css';
import { toClassNames } from '../../../lib/others/other-utils';

export const MenuFadeInAnimation = ({
  className,
  contents,
  onAnimationStart,
  onAnimationComplete,

  children,
}: {
  className?: string;
  contents?: boolean;
  onAnimationStart?: () => void;
  onAnimationComplete?: () => void;

  children: ReactNode;
}) => {
  return (
    <div
      className={toClassNames([
        className,
        contents ? styles.menuButtonFadeInAnimation : styles.BackfadeInAnimation,
      ])}
      onAnimationStart={onAnimationStart}
      onAnimationEnd={onAnimationComplete}
    >
      {children}
    </div>
  );
};

// Author: Team member
