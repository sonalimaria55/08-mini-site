import { createSlice } from '@reduxjs/toolkit'

 const ReduxCounterSlice = createSlice({
  name: 'reduxCounter',
  initialState:{
    count:0,
    performedAction:""

  },
  reducers: {
    increment: (state,action) => {
     console.log(action.payload);
     state.count+=1;
      state.performedAction=action.payload;
    },
    decrement: (state,action) => {
      state.count -= 1;
      state.performedAction=action.payload;
    },
    reset: (state, action) => {
      state.count=0;
      state.performedAction=action.payload;
    },
  },
})

// Action creators are generated for each case reducer function
export const { increment, decrement, reset } = ReduxCounterSlice.actions

export default ReduxCounterSlice.reducer