import { style } from '@vanilla-extract/css';

const bottomButtons = style({
  display: 'flex',
  gap: '22px',
  zIndex: 1,
});

const iconLock = style({
  position: 'absolute',
  top: '10px',
  left: '746px',
});

const catchCampaign = style({
  position: 'absolute',
  top: '-60px',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 2,
});

const attentionPickup = style({
  position: 'absolute',
  top: '-100px',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 2,
});

const styles = {
  bottomButtons,
  iconLock,
  catchCampaign,
  attentionPickup,
};
export default styles;

// Author: Nayuta
