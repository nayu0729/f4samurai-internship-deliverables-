import { style } from '@vanilla-extract/css';

export const rank = style({
  position: 'relative',
  display: 'inline-block',
});

export const backgroundImage = style({
  display: 'block',
  width: '248px',
  height: '330px',
});

export const rankTextImage = style({
  position: 'absolute',
  top: '28px',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '60%',
  height: 'auto',
});

export const rankValue = style({
  position: 'absolute',
  top: '84px',
  left: '50%',
  transform: 'translateX(-50%)',
  textAlign: 'center',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
});

export const rankValueText = style({
  fontFamily: 'CustomMincho',
  fontSize: '110px',
  lineHeight: '110px',
  fontWeight: '900',
  background: 'linear-gradient(to bottom, #9E8442, #FFDE8D)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  color: 'transparent',
  display: 'inline-block',
  textAlign: 'center',
});

export const favoriteCharaImage = style({
  position: 'absolute',
  left: '50%',
  bottom: '32px',
  transform: 'translateX(-50%)',
  width: '186px',
  height: '94px',
});

export const gaugeExpImage = style({
  position: 'absolute',
  bottom: '11px',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '80%',
  height: 'auto',
});

// Author: Nayuta
