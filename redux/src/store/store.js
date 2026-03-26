import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/TodoSlice"
import authReducer from "../features/AuthSlice"

export const store = configureStore({
    reducer: {
        todo: todoReducer,
        auth: authReducer
    }
})