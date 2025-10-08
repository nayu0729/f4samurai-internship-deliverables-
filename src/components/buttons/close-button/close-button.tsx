import { toClassNames } from '../../../lib/others/other-utils';
import styles from './close-button.css';

export const CloseButton = ({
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
