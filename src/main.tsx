import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/app.js';
import { sendRequestAsync } from './lib/api/api-client.js';
import { appGlobals } from './lib/app-variables.js';
import './styles/base.css';

const enableMocking = async () => {
  if (process.env.NODE_ENV !== 'development') return;

  const { worker } = await import('./mocks/browser.js');
  return worker.start({
    onUnhandledRequest: 'bypass', // NOTE: モックされていないリクエストを警告なしでスルーさせる
  });
};

const initialize = async () => {
  // NOTE: 長押し時にコンテキストメニューを表示しない
  document.oncontextmenu = () => {
    return false;
  };

  enableMocking().then(async () => {
    await sendRequestAsync('/api/OutGame')
      .then((data) => {
        const { user, cardList, userCardList, characterList } = data;

        // console.log('user:', user);
        // console.log('cardList:', cardList);
        // console.log('userCardList:', userCardList);

        appGlobals.user = user;
        appGlobals.cardList = cardList;
        appGlobals.userCardList = userCardList;
        appGlobals.characterList = characterList;

        root.render(
          <React.StrictMode>
            <App />
          </React.StrictMode>,
        );
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  });
};

const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement!);

void initialize();
