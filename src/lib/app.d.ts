export type UserBean = {
  userName: string;
  userRank: string;
  currentStamina: string;
  maxStamina: string;
  Money: string;
  Gold: string;
};
export type CardBean = {
  cardId: number;
  name: string;
};
export type UserCardBean = {
  cardId: number;
  level: number;
  experience: number;
};

export type CharacterList = {
  characterName: string;
  texts: Array<string>;
  imgPath: string;
};
