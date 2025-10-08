import { toClassNames } from '../../../lib/others/other-utils';
import styles from './plus-button.css';

export const PlusButton = ({
  className,
  onTouch,
}: {
  className?: string;
  onTouch: () => void;
}) => {
  return (
    <button
      className={toClassNames([
        className,
        styles.button,
      ])}
      onTouchEnd={onTouch}
    >
    </button>
  );
};
