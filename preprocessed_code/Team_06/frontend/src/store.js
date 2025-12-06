import { configureStore } from '@reduxjs/toolkit'
import userReducer from './reducers/user.js'
import courseReducer from './reducers/course.js'
import storage from 'redux-persist/lib/storage'
import { persistReducer, persistStore } from 'redux-persist'
import { combineReducers } from 'redux'
import questionsReducer from './reducers/questions.js'
const persistConfig = {
key: 'root',
storage,
}
const rootReducer = combineReducers({
user: userReducer,
course: courseReducer,
questions: questionsReducer,
})
const persistedReducer = persistReducer(persistConfig, rootReducer)
export const store = configureStore({
reducer: persistedReducer,
middleware: (getDefaultMiddleware) =>
getDefaultMiddleware({
serializableCheck: false,
}),
})
export const persistor = persistStore(store)