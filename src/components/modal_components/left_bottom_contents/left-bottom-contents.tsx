import { toClassNames } from '../../../lib/others/other-utils';
import { MainButton } from '../../../components/buttons';
import styles from './left-bottom-contents.css';
import { AssetImage } from '../../..//components/images';
import { Texts, NameTexts } from '../../../components/texts';
import { CharacterList } from '../../..//lib/app';

export const LeftBottomContents = ({
  className,
  text,
  character,
  onTouch,
}: {
  className?: string;
  text: string;
  character: CharacterList;
  onTouch?: () => void;
}) => {
  return (
    <div className={toClassNames([
      className,
      styles.contents,
    ])}
    >
      <div className={styles.buttonContents}>
        <AssetImage
          filePath="UI/list/bg.png"
        />
        <MainButton
          className={styles.button}
          path="UI/list/button.png"
          onTouch={() => {}}
        />
        <Texts
          className={styles.listTexts}
          text="LIST"
        />
      </div>
      <div className={styles.bannerContents}>
        <MainButton
          path="UI/banner_slider/banner_sample_1.png"
          onTouch={() => {}}
        />
        <AssetImage
          className={styles.bannerSlider}
          filePath="UI/banner_slider/bg.png"
        />
        <AssetImage
          className={styles.bannerIcon}
          filePath="UI/banner_slider/icon.png"
        />
        <Texts
          className={styles.bannerTexts}
          text="1/1 まで"
        />
      </div>
      <div
        className={styles.commentComponents}
      >
        <AssetImage
          className={styles.btnSwitch}
          filePath="UI/comment/btn_switch.png"
        />
        <AssetImage
          className={styles.commentBg}
          filePath="UI/comment/bg.png"
        />
        <AssetImage
          className={styles.commentBgName}
          filePath="UI/comment/bg_name.png"
        />
        <Texts
          className={styles.commentTexts}
          text={text}
        />
        <div className={styles.nameAndVoiceIcon}>
          <button onTouchEnd={onTouch}>
            <NameTexts
              className={styles.nameTexts}
              text={character.characterName}
            />
          </button>
          <AssetImage
            className={styles.iconVoice}
            filePath="UI/comment/icon_voice.png"
          />
        </div>
      </div>
    </div>
  );
};

// Author: Team member
