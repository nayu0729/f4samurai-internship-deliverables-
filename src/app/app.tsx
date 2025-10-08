import { useState } from 'react';
import { SampleButton } from '../components/buttons/sample-button/sample-button';
import { appGlobals } from '../lib/app-variables';
import styles from './app.css';
import { GameModal } from '../features/modals';

export const App = () => {
  const { user, cardList, userCardList, characterList } = appGlobals;
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <div className={styles.app}>
      {/* TODO: 仮置き */}
      <SampleButton
        className={styles.sampleButton}
        text="仮ボタン"
        onTouch={() => {
          setModalVisible((prev) => {
            return !prev;
          });
        }}
      />

      {/* TODO: 仮置き */}
      <GameModal
        visible={modalVisible}
        user={user}
        cardList={cardList}
        userCardList={userCardList}
        characterList={characterList}
        onClose={() => {
          setModalVisible(false);
        }}
      />
    </div>
  );
};

export default App;
