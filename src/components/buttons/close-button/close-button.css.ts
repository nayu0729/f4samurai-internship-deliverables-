import { style } from '@vanilla-extract/css';

const button = style({
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  backgroundColor: 'gray',
  selectors: {
    '&::before': {
      content: '',
      position: 'absolute',
      top: 'calc(50% - 6px / 2)',
      left: 'calc(50% - 50px / 2)',
      width: '50px',
      height: '6px',
      backgroundColor: 'white',
      transform: 'rotate(45deg)',
    },
    '&::after': {
      content: '',
      position: 'absolute',
      top: 'calc(50% - 6px / 2)',
      left: 'calc(50% - 50px / 2)',
      width: '50px',
      height: '6px',
      backgroundColor: 'white',
      transform: 'rotate(-45deg)',
    },
    '&:active': {
      transform: 'scale(0.95)',
    },
  },
});

const styles = {
  button,
};
export default styles;
