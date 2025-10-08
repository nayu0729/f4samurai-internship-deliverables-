import { AssetImage } from '../../images';
import { ModalText } from '../../modals';
import * as styles from './rank.css';
import { toClassNames } from '../../../lib/others/other-utils';
import { UserBean } from '../../../lib/app';

export const Rank = ({ className, userData }: { className?: string;userData: UserBean }) => {
  return (
    <div className={toClassNames([styles.rank, className])}>
      <AssetImage
        filePath="UI/rank/rank_bg.png"
        className={styles.backgroundImage}
      />
      <AssetImage
        filePath="UI/rank/rank_text.png"
        className={styles.rankTextImage}
      />
      <div className={styles.rankValue}>
        <ModalText className={styles.rankValueText} text={userData.userRank.toString()} />
      </div>
      <AssetImage
        filePath="UI/rank/favorite_chara.png"
        className={styles.favoriteCharaImage}
      />
      <AssetImage
        filePath="UI/rank/gauge_exp_bg.png"
        className={styles.gaugeExpImage}
      />
    </div>
  );
};

// Author: Nayuta
