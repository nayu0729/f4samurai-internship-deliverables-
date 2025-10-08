import { style } from '@vanilla-extract/css';

const contents = style({
  display: 'flex',
  flexDirection: 'column',
});

const buttonContents = style({
  position: 'relative',
});

const button = style({
  position: 'absolute',
  left: '0',
  bottom: '20px',
});

const listTexts = style({
  position: 'absolute',
  fontSize: '32px',
  fontFamily: 'CustomMincho',
  color: '#F5E6FF4D',
  top: '22px',
  left: '71px',
});

const bannerContents = style({
  position: 'relative',
});

const bannerSlider = style({
  position: 'absolute',
  left: '196px',
  top: '117px',
});

const bannerIcon = style({
  position: 'absolute',
  left: '219px',
  top: '126px',
});

const bannerTexts = style({
  position: 'absolute',
  color: 'white',
  left: '243px',
  top: '125px',
});

const commentComponents = style({
  position: 'relative',
});

const btnSwitch = style({
  position: 'absolute',
  top: '31px',
  left: '0px',
  zIndex: '1',
});

const commentBg = style({
  position: 'absolute',
  top: '31px',
  left: '0px',
});

const commentBgName = style({
  position: 'absolute',
  top: '31px',
  left: '0px',
});

const commentTexts = style({
  position: 'absolute',
  fontSize: '20px',
  color: 'white',
  top: '98px',
  left: '24px',
});

const nameAndVoiceIcon = style({
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  top: '42px',
  left: '61px',
});

const nameTexts = style({
  position: 'relative',
  fontSize: '24px',
  color: 'darkviolet',
});

const iconVoice = style({
  position: 'relative',
  zIndex: '1',
});

const styles = {
  contents,
  buttonContents,
  button,
  listTexts,

  bannerContents,
  bannerSlider,
  bannerIcon,
  bannerTexts,

  commentComponents,
  btnSwitch,
  commentBg,
  commentBgName,
  commentTexts,
  nameAndVoiceIcon,
  nameTexts,
  iconVoice,
};

export default styles;

// Author: Team member
