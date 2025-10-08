import { style } from '@vanilla-extract/css';

const character = style({
  position: 'absolute',
  width: '1392px',
  height: '2475px',
  clipPath: 'inset(247px 446px 1237px 320px)', // 上247px 右446px 下1237px 左320px を切り取る
  transform: 'translate(-320px, -247px)', // 切り取った左と上の分だけ移動
});

const styles = {
  character,
};

export default styles;

// Author: Team member
