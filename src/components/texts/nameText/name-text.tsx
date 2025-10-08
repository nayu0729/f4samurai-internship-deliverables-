import { toClassNames } from '../../../lib/others/other-utils';
import styles from './name-text.css';

export const NameTexts = ({
  className,
  text,
}: {
  className?: string;
  text: string;
}) => {
  return (
    <p
      className={toClassNames([
        className,
        styles.text,
      ])}
    >
      {text}
    </p>
  );
};

// Author: Team member
