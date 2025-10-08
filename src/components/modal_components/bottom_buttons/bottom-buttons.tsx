import { useState } from 'react';
import { toClassNames } from '../../../lib/others/other-utils';
import styles from './bottom-buttons.css';

import { MainButton } from '../../buttons';
import { AssetImage } from '../../images';

export const BottomButtons = ({ className }: { className?: string }) => {
  const [isArenaActive, setIsArenaActive] = useState(true);
  const [isCampaignVisible, setIsCampaignVisible] = useState(false);
  const [pickupState, setPickupState] = useState(0); // 0: なし, 1: sample_1, 2: sample_2

  const handleArenaToggle = () => {
    setIsArenaActive((prev) => {
      return !prev;
    });
  };

  const handleCampaignToggle = () => {
    setIsCampaignVisible((prev) => {
      return !prev;
    });
  };

  const handlePickupCycle = () => {
    setPickupState((prev) => {
      return (prev + 1) % 3;
    });
  };

  return (
    <>
      <div className={toClassNames([className, styles.bottomButtons])}>
        <MainButton
          path="UI/fotter_button_list/btn_enhancement.png"
          onTouch={() => {}}
        />
        <MainButton
          path="UI/fotter_button_list/btn_team.png"
          onTouch={() => {}}
        />
        <MainButton
          path="UI/fotter_button_list/btn_guild.png"
          onTouch={() => {}}
        />
        <MainButton
          path={
            isArenaActive
              ? 'UI/fotter_button_list/btn_arena_active.png'
              : 'UI/fotter_button_list/btn_arena_locked.png'
          }
          onTouch={handleArenaToggle}
        />
        {isArenaActive ? null : (
          <AssetImage
            className={styles.iconLock}
            filePath="UI/fotter_button_list/icon_lock.png"
          />
        )}

        <div style={{ position: 'relative' }}>
          <MainButton
            path="UI/fotter_button_list/btn_scout.png"
            onTouch={handlePickupCycle}
          />
          {pickupState === 1 && (
            <AssetImage
              className={styles.attentionPickup}
              filePath="UI/fotter_button_list/attention_pickup_sample_1.png"
            />
          )}
          {pickupState === 2 && (
            <AssetImage
              className={styles.attentionPickup}
              filePath="UI/fotter_button_list/attention_pickup_sample_2.png"
            />
          )}
        </div>
        <div style={{ position: 'relative' }}>
          <MainButton
            path="UI/fotter_button_list/btn_quest.png"
            onTouch={handleCampaignToggle}
          />
          {isCampaignVisible && (
            <AssetImage
              className={styles.catchCampaign}
              filePath="UI/fotter_button_list/catch_campaign.png"
            />
          )}
        </div>
      </div>
    </>
  );
};

// Author: Nayuta
