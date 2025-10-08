import { MainButton } from '../../../components/buttons';
import styles from './menu-contents.css';

export const MenuContents = ({
  className,
  classNameRightSide,
  onTouch,
}: {
  className?: string;
  classNameRightSide?: string;
  onTouch: () => void;
}) => {
  return (
    <>
      <div className={classNameRightSide}>
        <div className={styles.rightSideButtons1}>
          <MainButton
            path="UI/menu_buttons/large/btn_bgm.png"
            onTouch={() => {}}
          />
          <MainButton
            path="UI/menu_buttons/large/btn_item.png"
            onTouch={() => {}}
          />
        </div>
        <div className={styles.rightSideButtons2}>
          <MainButton
            path="UI/menu_buttons/large/btn_help.png"
            onTouch={() => {}}
          />
          <MainButton
            path="UI/menu_buttons/large/btn_config.png"
            onTouch={() => {}}
          />
          <MainButton
            path="UI/menu_buttons/large/btn_profile.png"
            onTouch={() => {}}
          />
          <MainButton
            path="UI/menu_buttons/large/btn_archive.png"
            onTouch={() => {}}
          />
        </div>
      </div>
    </>
  );
};

// Author: Team member
