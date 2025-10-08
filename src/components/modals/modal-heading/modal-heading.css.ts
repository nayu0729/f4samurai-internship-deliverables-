import { style } from '@vanilla-extract/css';

const heading = style({
  position: 'relative',
  width: '96%',
  height: '60px',
  fontFamily: 'CustomMincho, serif',
  fontSize: '36px',
  lineHeight: '60px',
  color: 'white',
  backgroundColor: 'darkcyan',
  padding: '0 10px',
  marginBottom: '20px',
});

const styles = {
  heading,
};
export default styles;
