import {configureStore} from "@reduxjs/toolkit";
import {profileReducer} from "./profileSlice.ts";
import {type TypedUseSelectorHook, useDispatch, useSelector} from "react-redux";
import {quoteReducer} from "./contentSlice.ts";

export const store = configureStore({
    reducer: {
        profile: profileReducer,
        quote: quoteReducer,

    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;