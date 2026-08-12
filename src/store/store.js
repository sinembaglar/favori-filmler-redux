import { applyMiddleware, legacy_createStore as createStore } from 'redux';
import logger from 'redux-logger';

import reducer from './reducers/index.js';
import { saveFavoriteIds } from './localStorage.js';

// Logger sadece geliştirmede: canlıda kullanıcının konsolunu kirletmesin ve
// paket boyutuna gereksiz yük binmesin.
const middleware = import.meta.env.DEV ? [logger] : [];

export const myStore = createStore(reducer, applyMiddleware(...middleware));

myStore.subscribe(() => {
  saveFavoriteIds(myStore.getState().favMovies.map((movie) => movie.id));
});
