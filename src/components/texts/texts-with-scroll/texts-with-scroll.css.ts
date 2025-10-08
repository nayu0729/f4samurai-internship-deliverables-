import { style } from '@vanilla-extract/css';

const textWithScroll = style({
  overflow: 'scroll',
});
const textInScroll = style({
  position: 'relative',
  fontSize: '26px',
  lineHeight: '1',
  color: 'darkviolet',
});

const styles = {
  textWithScroll,
  textInScroll,
};
export default styles;
