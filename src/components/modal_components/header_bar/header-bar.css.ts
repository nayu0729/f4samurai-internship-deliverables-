import { style } from '@vanilla-extract/css';

const headerBar = style({
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  zIndex: 1,
  left: '0px',
});

const headerBarBackground = style({
  position: 'absolute',
  top: '0',
  right: '100px',
  zIndex: -1,
});

const staminaContainer = style({
  top: '11px',
  display: 'flex',
  gap: '0px',
});

const staminaText = style({
  top: '8px',
  right: '7px',
  fontSize: '18px !important',
  color: 'white',
});

const currentStamina = style({
  fontSize: '32px !important',
  lineHeight: '32px',
  color: 'white',
});

const maxStamina = style({
  fontSize: '24px !important',
  lineHeight: '32px',
  color: 'white',
});

const itemMoneyText = style({
  position: 'absolute',
  top: '18px',
  fontSize: '32px !important',
  lineHeight: '32px',
  color: 'white',
  transform: 'translateY(-50%)',
});

const itemGoldText = style({
  position: 'absolute',
  top: '18px',
  left: '8px',
  fontSize: '32px !important',
  lineHeight: '32px',
  color: 'white',
  transform: 'translateY(-50%)',
});

const menuButton = style({
  position: 'absolute',
  top: '-25px',
  right: '0',
});

const addButton = style({
  transform: 'translateY(-24px)',
});

const styles = {
  headerBar,
  headerBarBackground,
  staminaContainer,
  staminaText,
  currentStamina,
  maxStamina,
  itemMoneyText,
  itemGoldText,
  menuButton,
  addButton,
};

export default styles;

// Author: Nayuta
