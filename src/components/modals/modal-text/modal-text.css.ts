import { style } from '@vanilla-extract/css';

const text = style({
  position: 'relative',
  fontSize: '30px',
  lineHeight: '40px',
  color: 'white', // darkslateblueから変更
});

const styles = {
  text,
};
export default styles;
