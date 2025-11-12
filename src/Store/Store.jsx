import { configureStore } from '@reduxjs/toolkit'
import todoReduxcer from '../Features/TodoSlice'

export const storeVariable = configureStore({
  reducer: todoReduxcer,
})