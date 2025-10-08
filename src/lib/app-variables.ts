import { CardBean, UserBean, UserCardBean, CharacterList } from './app';

type AppGlobals = {
  user: UserBean | undefined;
  cardList: Array<CardBean> | undefined;
  userCardList: Array<UserCardBean> | undefined;
  characterList: Array<CharacterList> | undefined;
};
export const appGlobals: AppGlobals = {
  user: undefined,
  cardList: undefined,
  userCardList: undefined,
  characterList: undefined,
};
