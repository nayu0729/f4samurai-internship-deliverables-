import { style } from '@vanilla-extract/css';

const sampleModal = style({
  position: 'absolute',
  top: '2%',
  left: '2%',
  width: '96%',
  height: '96%',
  padding: '2%',
  backgroundColor: 'lightskyblue',
  border: '6px white solid',
  borderRadius: '30px',
  overflowY: 'auto',
});
const hide = style({
  opacity: 0,
  pointerEvents: 'none',
});

const closeButton = style({
  position: 'absolute',
  top: '10px',
  right: '10px',
});

const userName = style({
  position: 'relative',
  fontSize: '36px',
  color: 'white',
});

const userCard = style({
  position: 'relative',
  fontSize: '36px',
  color: 'white',
});

const textsWithScroll = style({
  position: 'relative',
  width: '600px',
  height: '100px',
});

const sampleImage = style({
  position: 'relative',
  width: '150px',
  height: '50px',
});

const counter = style({
  position: 'relative',
  display: 'flex',
  columnGap: '20px',
  marginTop: '20px',
  marginBottom: '20px',
});

const count = style({
  position: 'relative',
  fontSize: '36px',
  lineHeight: '80px',
  color: 'white',
  textAlign: 'center',
});

const plusButton = style({
  position: 'relative',
});

const styles = {
  sampleModal,
  hide,

  closeButton,

  userName,
  userCard,

  textsWithScroll,
  sampleImage,

  counter,
  count,
  plusButton,

};

export default styles;
