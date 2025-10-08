import { AssetImage } from '../../../components/images';
import { toClassNames } from '../../../lib/others/other-utils';
import styles from './main-button.css';

export const MainButton = ({
  className,
  classNameImg,
  text,
  path,
  onTouch,
}: {
  className?: string;
  classNameImg?: string;
  text?: string;
  path?: string;
  onTouch: () => void;
}) => {
  return (
    <button
      className={toClassNames([className, styles.button])}
      onTouchEnd={onTouch}
    >
      {path ? (
        <AssetImage
          className={classNameImg}
          filePath={path}
        />
      ) : null}
      {text}
    </button>
  );
};
