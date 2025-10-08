import { style } from '@vanilla-extract/css';

const rightSideButtons = style({
  position: 'relative',
});

const rightSideButtons1 = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '47px',
  paddingBottom: '24px',
});

const rightSideButtons2 = style({
  display: 'flex',
  gap: '40px',
});

const styles = {
  rightSideButtons,
  rightSideButtons1,
  rightSideButtons2,
};

export default styles;

// Author: Team member
