import { style } from '@vanilla-extract/css';

const rightSideButtons = style({
  display: 'flex',
  flexDirection: 'row-reverse',
  gap: '40px',
});

const rightSideButtons1 = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '39px',
});

const rightSideButtons2 = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  paddingTop: '131px',
  zIndex: '5',
});

const styles = {
  rightSideButtons,
  rightSideButtons1,
  rightSideButtons2,
};

export default styles;

// Author: Team member
