import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './counterSlice'
export const store = configureStore({
    reducer:{
        counter:counterReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
/* when user clicks on button dispatch an action which will call the reducer function that updates the state in the slice and subscribed to store using useSelector to get the updated state and update the UI accordingly */