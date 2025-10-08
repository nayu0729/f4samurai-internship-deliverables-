import { keyframes, style } from '@vanilla-extract/css';

const menuButtonFadeOutKeyframes = keyframes({
  '0%': {
    opacity: '1',
    transform: 'translateX(0)',
  },
  '100%': {
    opacity: '0',
    transform: 'translateX(100px)',
    pointerEvents: 'none',
  },
});

const menuButtonFadeOutAnimation = style({
  animationName: menuButtonFadeOutKeyframes,
  animationDuration: '0.5s',
  animationFillMode: 'forwards',
});

const BackfadeOutKeyframes = keyframes({
  '0%': {
    opacity: '1',
  },
  '100%': {
    opacity: '0',
    pointerEvents: 'none',
  },
});

const BackfadeOutAnimation = style({
  animationName: BackfadeOutKeyframes,
  animationDuration: '0.5s',
  animationFillMode: 'forwards',
});

const styles = {
  menuButtonFadeOutAnimation,
  BackfadeOutAnimation,
};
export default styles;
