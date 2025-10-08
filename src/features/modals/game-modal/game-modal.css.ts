import { style } from '@vanilla-extract/css';

const sampleModal = style({
  width: '100%',
  height: '100%',
  backgroundImage: 'url(../../../assets/UI/background/bg_home.png)',
  zIndex: -100,
});
const hide = style({
  opacity: 0,
  pointerEvents: 'none',
});

const closeButton = style({
  position: 'absolute',
  top: '10px',
  right: '10px',
});

const mainButton = style({
  position: 'absolute',
  top: 'calc(50% - 100px / 2)',
  left: 'calc(50% - 300px / 2)',
});

const bottomButtons = style({
  position: 'absolute',
  top: '823px',
  left: '603px',
});

const rightSideButtons = style({
  position: 'absolute',
  top: '167px',
  left: '1625px',
});

const leftBottomContents = style({
  position: 'absolute',
  top: '579px',
  left: '30px',
});

const setCharacter = style({
  position: 'absolute',
  top: '87px',
  left: '187px',
});

const menuButton = style({
  position: 'absolute',
  top: '25px',
  left: '1781px',
});

const headerBar = style({
  position: 'absolute',
  top: '50px',
  right: '39px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 16px',
  // TODO:フレキシブルデザイン
  width: '888px',
  height: '60px',
  zIndex: '5',
});

const rank = style({
  position: 'absolute',
  top: '14px',
  left: '15px',
});

const menuModal = style({
  zIndex: '10',
});

const styles = {
  sampleModal,
  hide,

  closeButton,

  mainButton,
  bottomButtons,
  rightSideButtons,
  leftBottomContents,
  setCharacter,
  menuButton,
  headerBar,
  rank,
  menuModal,
};

export default styles;

// Author: Team member, Nayuta
