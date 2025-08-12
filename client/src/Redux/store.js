// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import logger from 'redux-logger';
import productReducer from './slices/productSlice';

// Redux Persist configuration
const persistConfig = {
  key: 'root',
  version: 1,
  storage,
  // You can also add a 'whitelist' or 'blacklist' to specify which
  // slices of state to persist.
};

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, productReducer);

// Configure the store
export const store = configureStore({
  reducer: {
    product: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // We need to ignore these actions for redux-persist to work correctly
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(logger), // Add redux-logger to the middleware
});

// Create a persistor
export const persistor = persistStore(store);