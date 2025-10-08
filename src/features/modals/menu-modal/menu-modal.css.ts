import { style } from '@vanilla-extract/css';

const closeButton = style({
  position: 'absolute',
  top: '25px',
  left: '1781px',
  zIndex: '5',
});

const rightSideButtons = style({
  position: 'absolute',
  top: '460px',
  left: '985px',
});

const menuBack = style({
  position: 'absolute',
  top: '0',
  left: '0px',
  height: '100%',
  width: '100%',
  background: 'linear-gradient(to right, #5E5A5A33, #000000)',
  zIndex: '4',
});

const menuBanner = style({
  position: 'absolute',
  fontSize: '80px',
  color: '#8700e869',
  fontWeight: '900',
  writingMode: 'vertical-rl',
  top: '327px',
  left: '1655px',
  width: '256px',
  height: '587px',
  zIndex: '5',
});

const textFont = style({
  fontFamily: 'CustomMincho',
});

const backMenuBanner = style({
  position: 'absolute',
  top: '61px',
  left: '1831px',
  height: '937px',
  width: '2px',
  backgroundColor: '#8800E8',
  zIndex: '4',
});

const styles = {
  closeButton,
  rightSideButtons,
  menuBack,
  menuBanner,
  textFont,
  backMenuBanner,
};

export default styles;

// Author: Team member
