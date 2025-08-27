import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {Stats, User} from "../utils/types";


export type ProfileSlice = User & Stats

const initialState: ProfileSlice = {
    name: 'Donald Trump',
    avatar: 'https://yt3.googleusercontent.com/RfmwP7VWyiM2oMkZF8R1lYNpsftqIg5skUOFlK4e-cTJI0zFcUnCuShbNn9Bh6YOAFFsGehINA=s900-c-k-c0x00ffffff-no-rj',
    followers: 0,
    subscribers: 0
}


const profileSlice = createSlice({
    name: "profile",
    initialState,
    reducers: {
        setName (state, action: PayloadAction<string>){
            state.name = action.payload
        },
        setAvatar(state, action: PayloadAction<string>){
            state.avatar=action.payload
        },
        changeStat(state, action: PayloadAction<{ type: keyof Stats; num: number }>) {
            const { type, num } = action.payload;
            state[type] = Math.max(0, state[type] + num);
        },
    }


})

export const profileActions=profileSlice.actions
export const profileReducer=profileSlice.reducer