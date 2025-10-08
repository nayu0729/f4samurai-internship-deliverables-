import { ReactNode, useState } from 'react';
import styles from './menu-modal.css';
import { toClassNames } from '../../../lib/others/other-utils';
import { MenuFadeInAnimation, MenuFadeOutAnimation } from '../../../components/animation';
import { MenuContents } from '../../../components/menu_modal_components';
import { MainButton } from '../../../components/buttons';
import { Texts } from '../../../components/texts';

export const MenuModal = ({
  className,
  visible,
  onClose,
}: {
  className?: string;
  visible: boolean;
  onClose: () => void;
}) => {
  const [closing, setClosing] = useState(false);

  return (
    <div
      className={toClassNames([
        className,
      ])}
    >
      <MainButton
        className={styles.closeButton}
        path="UI/header/btn_close.png"
        onTouch={() => {
          setClosing(true);
        }}
      />
      <Wrapper
        visible={visible}
        closing={closing}
        onClosed={() => {
          setClosing(false);
          onClose();
        }}
        contents={false}
      >
        <MenuBack />
        <MenuBanner />
      </Wrapper>
      <Wrapper
        visible={visible}
        closing={closing}
        onClosed={() => {
          setClosing(false);
          onClose();
        }}
        contents={true}
      >
        <Menu
          onTouchClose={() => {
            setClosing(true);
          }}
        />
      </Wrapper>
    </div>
  );
};

const Wrapper = ({
  visible,
  closing,
  onClosed,
  children,
  contents,
}: {
  visible: boolean;
  closing: boolean;
  onClosed?: () => void;
  children: ReactNode;
  contents?: boolean;
}) => {
  if (closing) {
    return (
      <MenuFadeOutAnimation
        onAnimationComplete={() => {
          onClosed?.();
        }}
        contents={contents}
      >
        {children}
      </MenuFadeOutAnimation>
    );
  }

  if (visible) {
    return (
      <MenuFadeInAnimation
        contents={contents}
      >
        {children}
      </MenuFadeInAnimation>
    );
  }
  return null;
};

const Menu = ({
  className,
  onTouchClose,
}: {
  className?: string;
  onTouchClose: () => void;
}) => {
  return (
    <>
      <MenuContents
        classNameRightSide={styles.rightSideButtons}
        onTouch={onTouchClose}
      />
    </>
  );
};

const MenuBack = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <div className={styles.menuBack} />
  );
};

const MenuBanner = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <>
      <div className={styles.menuBanner}>
        <Texts
          className={styles.textFont}
          text="M E N U"
        />
      </div>
      <div className={styles.backMenuBanner} />
    </>
  );
};

// Author: Team member
