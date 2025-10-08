import styles from './header-bar.css';
import { MainButton } from '../../buttons';
import { ModalText } from '../../modals';
import { AssetImage } from '../../images';
import { UserBean } from '../../../lib/app';

export const HeaderBar = ({
  className,
  userData,
  onTouch,
}: {
  className?: string;
  userData: UserBean;
  onTouch: () => void;
}) => {
  return (
    <div className={className}>
      <AssetImage
        className={styles.headerBarBackground}
        filePath="UI/header/bg.png"
      />
      <div className={styles.headerBar}>
        {/* スタミナ */}
        <div className={styles.staminaContainer}>
          <ModalText className={styles.staminaText} text="スタミナ" />
          <ModalText
            className={styles.currentStamina}
            text={userData.currentStamina.toString()}
          />
          <ModalText
            className={styles.maxStamina}
            text={`/${userData.maxStamina.toString()}`}
          />
        </div>
        <MainButton
          className={styles.addButton}
          path="UI/header/btn_add.png"
          onTouch={() => {}}
        />
        <AssetImage filePath="UI/header/icon_item_money.png" />
        <ModalText
          className={styles.itemMoneyText}
          text={userData.Money.toString()}
        />
        <MainButton
          className={styles.addButton}
          path="UI/header/btn_add.png"
          onTouch={() => {}}
        />
        <AssetImage filePath="UI/header/icon_item_gold.png" />
        <ModalText
          className={styles.itemGoldText}
          text={userData.Gold.toString()}
        />
      </div>

      <MainButton className={styles.menuButton} path="UI/header/btn_menu.png" onTouch={onTouch} />
    </div>
  );
};

// Author: Nayuta
