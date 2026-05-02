import { configureStore } from '@reduxjs/toolkit'
// import { ReduxCounterReducer } from './Slices/ReduxCounterReducer.js'
import counterReducer from "./Slices/ReduxCounterSlice.js";

export const store = configureStore({
    name: "store",
    reducer: {
    reduxCounter: counterReducer,
    },
})
export default store;