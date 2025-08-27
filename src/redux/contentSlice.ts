import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {QuoteState} from "../utils/types";

export const fetchRequest = createAsyncThunk(
    'quote/fetchQuote',
    async () => {
        const response = await fetch("https://api.whatdoestrumpthink.com/api/v1/quotes/random")
        if (!response.ok) throw new Error("Error!")
        const data = await response.json()
        return data.message

    })
const initialState: QuoteState = {
    quotes: [],
    text:""

}
const contentSlice = createSlice({
    name: 'quote',
    initialState,

    reducers: {
        getQuote(state, action: PayloadAction<string>) {
            state.quotes.push(action.payload|| state.text)
        }
    },
    extraReducers: builder => {
        builder.addCase(fetchRequest.pending, state => {
            state.text = "Loading..."
        })
            .addCase(fetchRequest.rejected, state => {
                state.text = "Error!"
            })
            .addCase(fetchRequest.fulfilled, (state, action) => {
                state.quotes.push(action.payload|| state.text)
                state.text=""
            })
    }
})

export const {getQuote} = contentSlice.actions
export const quoteReducer = contentSlice.reducer


