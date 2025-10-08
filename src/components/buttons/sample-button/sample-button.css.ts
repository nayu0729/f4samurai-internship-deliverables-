import { style } from '@vanilla-extract/css';

const button = style({
  width: '300px',
  height: '100px',
  fontSize: '60px',
  color: 'darkcyan',
  backgroundColor: 'lightblue',
  transition: 'transform 0.1s, background-color 0.1s',
  selectors: {
    '&:active': {
      transform: 'scale(0.95)',
    },
  },
});

const styles = {
  button,
};
export default styles;
