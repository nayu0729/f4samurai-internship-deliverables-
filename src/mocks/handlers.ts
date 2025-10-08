import { http, HttpResponse } from 'msw';

// モックデータ
const user = {
  userId: 1,
  userName: 'user name',
  userRank: '5',
  currentStamina: '9',
  maxStamina: '129',
  Money: '999,000,000',
  Gold: '999,000,000',
};

const cardList = [
  {
    cardId: 100,
    charaId: 1,
    name: 'card name 100',
    initialStatus: { hp: 10, atk: 20, def: 5 },
  },
  {
    cardId: 200,
    charaId: 2,
    name: 'card name 200',
    initialStatus: { hp: 15, atk: 25, def: 100 },
  },
];

const userCardList = [
  {
    userCardId: 1,
    cardId: 100,
    level: 10,
    experience: 500,
  },
  {
    userCardId: 2,
    cardId: 200,
    level: 15,
    experience: 1000,
  },
];

const characterList = [
  {
    characterName: 'スザク',
    texts: [
      'みっともなくあがいて、生きる意味を探し求める。酷いな、俺は。',
      '本日付けを持ちまして、このアッシュフォード学園に復学することになりました、枢木スザクです。よろしくお願いします。',
      'クリスマスを始めよう！',
      '超王騎神！ 決して諦めはしない！',
      'ランスロット 究極の極みへ！',
    ],
    imgPath: 'Live2D/スザク.png',
  },
  {
    characterName: 'ルルーシュ',
    texts: [
      'ルルーシュ・ヴィ・ブリタニアが命じる！！',
      'ぬるいんだよ貴族って。特権に寄生しているだけだから',
      '撃っていいのは、撃たれる覚悟があるヤツだけだと',
      '価値のある国に変えるんだ。ブルタニアの中から。間違った方法で手に入れた結果に価値はないと思うから',
      '人は差別されるためにある。だからこそ、人は争い競い合い、そこに進歩が生まれる。不平等は悪ではない。平等こそが悪なのだ',
    ],
    imgPath: 'Live2D/ルルーシュ.png',
  },
  {
    characterName: 'C.C.',
    texts: [
      '見つけた、私の…',
      '力があれば生きられるか？',
      '契約すれば、お前は人の世に生きながら、人とは違うことわりで生きることになる',
      '見込みどおり、面白い男のようだ',
      '私が銃を恐れるとでも思うのか？',
    ],
    imgPath: 'Live2D/CC.png',
  },
  {
    characterName: 'カレン',
    texts: [
      '見つけた、私の…',
      '力があれば生きられるか？',
      '契約すれば、お前は人の世に生きながら、人とは違うことわりで生きることになる',
      '見込みどおり、面白い男のようだ',
      '私が銃を恐れるとでも思うのか？',
    ],
    imgPath: 'Live2D/カレン.png',
  },
];

// MSWハンドラーの設定
export const handlers = [
  http.get('/api/OutGame', () => {
    return HttpResponse.json({
      user,
      cardList,
      userCardList,
      characterList,
    });
  }),
];

// Author: Team member
