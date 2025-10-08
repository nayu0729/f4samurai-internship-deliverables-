import { style, keyframes } from '@vanilla-extract/css';

const app = style({
  position: 'fixed',
  width: '100vw',
  height: '100vh',
  backgroundColor: 'gray',
});

const sampleButton = style({
  position: 'absolute',
  top: 'calc(50% - 100px / 2)',
  left: 'calc(50% - 300px / 2)',
  zIndex: '-1',
});

const styles = {
  app,
  sampleButton,
};
export default styles;
