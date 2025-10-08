import { ReactNode, useEffect, useMemo, useState } from 'react';

import { AssetImage } from '../../../components/images';
import { CloseButton, PlusButton } from '../../../components/buttons';
import { ModalContent, ModalHeading, ModalText } from '../../../components/modals';
import { CardBean, UserBean, UserCardBean } from 'src/lib/app';
import { TextsWithScroll } from '../../../components/texts';
import styles from './sample-modal.css';
import { toClassNames } from '../../../lib/others/other-utils';
import { FadeInAnimation, FadeOutAnimation } from '../../../components/animation';

export const SampleModal = ({
  visible,
  user,
  cardList,
  userCardList,
  onClose,
}: {
  visible: boolean;
  user: UserBean | undefined;
  cardList: Array<CardBean> | undefined;
  userCardList: Array<UserCardBean> | undefined;
  onClose: () => void;
}) => {
  const currentCardId = 100; // TODO: 仮置き

  if (!user || !cardList || !userCardList) {
    throw new Error('Required data is missing: user, cardList, or userCardList.');
  }

  const currentCard = cardList.find((obj) => {
    return obj.cardId === currentCardId;
  });
  const currentUserCard = userCardList.find((obj) => {
    return obj.cardId === currentCardId;
  });

  if (!currentCard || !currentUserCard) {
    throw new Error(`Card with ID ${currentCardId} not found in cardList or userCardList.`);
  }

  const [closing, setClosing] = useState(false);

  return (
    <div
      className={toClassNames([
        styles.sampleModal,
        !visible ? styles.hide : undefined,
      ])}
    >
      <Wrapper
        visible={visible}
        closing={closing}
        onClosed={() => {
          setClosing(false);
          onClose();
        }}
      >
        <Content
          user={user}
          currentCard={currentCard}
          currentUserCard={currentUserCard}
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
}: {
  visible: boolean;
  closing: boolean;
  onClosed?: () => void;
  children: ReactNode;
}) => {
  if (closing) {
    return (
      <FadeOutAnimation
        onAnimationComplete={() => {
          onClosed?.();
        }}
      >
        {children}
      </FadeOutAnimation>
    );
  }

  if (visible) {
    return (
      <FadeInAnimation>
        {children}
      </FadeInAnimation>
    );
  }
  return null;
};

const Content = ({
  user,
  currentCard,
  currentUserCard,
  onTouchClose,
}: {
  user: UserBean;
  currentCard: CardBean;
  currentUserCard: UserCardBean;
  onTouchClose: () => void;
}) => {
  return (
    <>
      <ModalHeading title="タイトル" />
      <p className={styles.userName}>{user.userName}</p>
      <div className={styles.userCard}>{`[${currentCard.name}] level: ${currentUserCard.level}, experience: ${currentUserCard.experience}`}</div>

      <ModalContent>
        <ModalText text="これはサンプルの文章です(1行目)" />
        <ModalText text="そして2行目のサンプルの文章です。" />
      </ModalContent>

      <ModalContent>
        <ModalText text="改行されるサンプルのテキストを表示します、改行されるサンプルのテキストを表示します。改行されるサンプルのテキストを表示します。" />
        <ModalText text="そして2行目のサンプルの文章です。" />
      </ModalContent>

      <ModalHeading title="スクロール付き文字列" />
      <ModalContent>
        <TextsWithScroll
          className={styles.textsWithScroll}
          texts={['スクロール付き文字列のテキスト', 'スクロール付き文字列のテキスト', 'スクロール付き文字列のテキスト', 'スクロール付き文字列のテキスト']}
        />
      </ModalContent>

      <ModalHeading title="サンプル画像" />
      <ModalText text="以下はサンプルの画像です。" />
      <ModalContent>
        <AssetImage
          className={styles.sampleImage}
          filePath="images/sample-image.png"
        />
      </ModalContent>

      <ModalHeading title="カウンター" />
      <ModalContent>
        <Counter />
      </ModalContent>

      <CloseButton
        className={styles.closeButton}
        onTouch={onTouchClose}
      />
    </>
  );
};

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.counter}>
      <p className={styles.count}>
        count is
        {` ${count}`}
      </p>
      <PlusButton
        className={styles.plusButton}
        onTouch={() => {
          setCount((prev) => {
            return prev + 1;
          });
        }}
      />
    </div>
  );
};
