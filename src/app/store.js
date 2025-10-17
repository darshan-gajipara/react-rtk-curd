import { configureStore } from "@reduxjs/toolkit";
import userDetails, { studentApi } from "../features/userDetailSlice";

export const store = configureStore({
    reducer: {
        app: userDetails,
        [studentApi.reducerPath]: studentApi.reducer,
    },
    middleware:(getDefaultMiddlewere) => getDefaultMiddlewere().concat(studentApi.middleware)
    
});