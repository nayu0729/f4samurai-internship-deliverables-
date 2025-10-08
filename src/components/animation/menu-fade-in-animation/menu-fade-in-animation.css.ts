import { keyframes, style } from '@vanilla-extract/css';

const menuButtonFadeInKeyframes = keyframes({
  '0%': {
    opacity: '0',
    transform: 'translate(100px, -100px)',
  },
  '100%': {
    opacity: '1',
    transform: 'translate(0, 0)',
    pointerEvents: 'auto',
  },
});

const menuButtonFadeInAnimation = style({
  animationName: menuButtonFadeInKeyframes,
  animationDuration: '0.8s',
  animationFillMode: 'forwards',
});

const BackfadeInKeyframes = keyframes({
  '0%': {
    opacity: '0',
  },
  '100%': {
    opacity: '1',
    pointerEvents: 'auto',
  },
});

const BackfadeInAnimation = style({
  animationName: BackfadeInKeyframes,
  animationDuration: '0.8s',
  animationFillMode: 'forwards',
});

const styles = {
  menuButtonFadeInAnimation,
  BackfadeInAnimation,
};
export default styles;
