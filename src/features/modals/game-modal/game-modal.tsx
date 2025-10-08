import { ReactNode, useState } from 'react';
import { CardBean, UserBean, UserCardBean, CharacterList } from 'src/lib/app';
import styles from './game-modal.css';
import { toClassNames } from '../../../lib/others/other-utils';
import { FadeInAnimation, FadeOutAnimation } from '../../../components/animation';
import { MenuModal } from '../menu-modal/menu-modal';
import { BottomButtons, LeftBottomContents, RightSideButtons, SetCharacter, HeaderBar, Rank } from '../../../components/modal_components';

type UserData = {
  userId: number;
  userName: string;
  Rank: number;
  currentStamina: number;
  maxStamina: number;
  money: number;
  gold: number;
};

const userData: UserData = {
  userId: 1,
  userName: 'user name',
  Rank: 1,
  currentStamina: 999,
  maxStamina: 999,
  money: 999999,
  gold: 999999999,
};

export const GameModal = ({
  visible,
  user,
  cardList,
  userCardList,
  characterList,
  onClose,
}: {
  visible: boolean;
  user: UserBean | undefined;
  cardList: Array<CardBean> | undefined;
  userCardList: Array<UserCardBean> | undefined;
  characterList: Array<CharacterList> | undefined;
  onClose: () => void;
}) => {
  const currentCardId = 100; // TODO: 仮置き
  const [currentCharacterIndex, setCurrentCharacterIndex] = useState(0);

  if (!user || !cardList || !userCardList || !characterList) {
    throw new Error('Required data is missing: user, cardList, or userCardList.');
  }

  const currentCard = cardList.find((obj) => {
    return obj.cardId === currentCardId;
  });
  const currentUserCard = userCardList.find((obj) => {
    return obj.cardId === currentCardId;
  });
  const currentCharacter = characterList[currentCharacterIndex];

  if (!currentCard || !currentUserCard || !currentCharacter) {
    throw new Error(`Card with ID ${currentCardId} not found in cardList or userCardList.`);
  }

  const [closing, setClosing] = useState(false);

  const handleCharacterTouch = () => {
    setCurrentCharacterIndex((prevIndex) => {
      return (prevIndex + 1) % characterList.length;
    });
  };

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
          currentCharacter={currentCharacter}
          onTouchClose={() => {
            setClosing(true);
          }}
          onTouchCharacter={() => {
            handleCharacterTouch();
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
  currentCharacter,
  onTouchClose,
  onTouchCharacter,
}: {
  user: UserBean;
  currentCard: CardBean;
  currentUserCard: UserCardBean;
  currentCharacter: CharacterList;
  onTouchClose: () => void;
  onTouchCharacter: () => void;
}) => {
  const [commentIndex, setCommnetIndex] = useState(0);

  const handleChangeCommentsIndex = () => {
    setCommnetIndex((prevIndex) => {
      return (prevIndex + 1) % currentCharacter.texts.length;
    });
  };

  const [menuModalVisible, setMenuModalVisible] = useState(false);

  return (
    <>
      <SetCharacter
        className={styles.setCharacter}
        imgPath={currentCharacter.imgPath}
        onTouch={handleChangeCommentsIndex}
      />
      <LeftBottomContents
        className={styles.leftBottomContents}
        text={currentCharacter.texts[commentIndex]}
        character={currentCharacter}
        onTouch={onTouchCharacter}
      />
      <BottomButtons
        className={styles.bottomButtons}
      />
      <RightSideButtons
        className={styles.rightSideButtons}
        onTouch={onTouchClose}
      />
      <HeaderBar
        className={styles.headerBar}
        userData={user}
        onTouch={() => {
          setMenuModalVisible(true);
        }}
      />
      <MenuModal
        className={menuModalVisible ? styles.menuModal : styles.hide}
        visible={menuModalVisible}
        onClose={() => {
          setMenuModalVisible(false);
        }}
      />
      <Rank className={styles.rank} userData={user} />
      <BottomButtons className={styles.bottomButtons} />
    </>
  );
};

// Author: Team member, Nayuta
