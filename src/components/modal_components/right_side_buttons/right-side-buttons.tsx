import { toClassNames } from '../../../lib/others/other-utils';
import { MainButton } from '../../../components/buttons';
import styles from './right-side-buttons.css';

export const RightSideButtons = ({
  className,
  onTouch,
}: {
  className?: string;
  onTouch: () => void;
}) => {
  return (
    <>
      <div className={toClassNames([
        className,
        styles.rightSideButtons,
      ])}
      >
        <div
          className={toClassNames([
            styles.rightSideButtons1,
          ])}
        >
          <MainButton
            path="UI/menu_buttons/small/btn_info.png"
            onTouch={onTouch}
          />
          <MainButton
            path="UI/menu_buttons/small/btn_present.png"
            onTouch={onTouch}
          />
          <MainButton
            path="UI/menu_buttons/small/btn_chara_change.png"
            onTouch={onTouch}
          />
          <MainButton
            path="UI/menu_buttons/small/btn_hide.png"
            onTouch={onTouch}
          />
        </div>
        <div
          className={toClassNames([
            styles.rightSideButtons2,
          ])}
        >
          <MainButton
            path="UI/menu_buttons/large/btn_mission.png"
            onTouch={onTouch}
          />
          <MainButton
            path="UI/menu_buttons/large/btn_shop.png"
            onTouch={onTouch}
          />
          <MainButton
            path="UI/menu_buttons/large/btn_training.png"
            onTouch={onTouch}
          />
        </div>
      </div>
    </>
  );
};

// Author: Team member
