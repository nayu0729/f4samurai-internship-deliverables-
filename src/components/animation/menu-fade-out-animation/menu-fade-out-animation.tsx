import { ReactNode } from 'react';
import styles from './menu-fade-out-animation.css';
import { toClassNames } from '../../../lib/others/other-utils';

export const MenuFadeOutAnimation = ({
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
        contents ? styles.menuButtonFadeOutAnimation : styles.BackfadeOutAnimation,
      ])}
      onAnimationStart={onAnimationStart}
      onAnimationEnd={onAnimationComplete}
    >
      {children}
    </div>
  );
};

// Author: Team member
