import { toClassNames } from '../../../lib/others/other-utils';
import { MainButton } from '../../../components/buttons';
import styles from './setCharacter.css';
import { AssetImage } from '../../../components/images';

export const SetCharacter = ({
  className,
  imgPath,
  onTouch,
}: {
  className?: string;
  imgPath: string;
  onTouch: () => void;
}) => {
  return (
    <div className={toClassNames([
      className,
    ])}
    >
      <MainButton
        classNameImg={styles.character}
        path={imgPath}
        onTouch={onTouch}
      />
    </div>
  );
};

// Author: Team member
