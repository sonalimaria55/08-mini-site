import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement,reset } from './store/Slices/ReduxCounterSlice.js'
 function ReduxCounter() {
    const value=useSelector((state) => state.reduxCounter.count);
    const action=useSelector((state) => state.reduxCounter.performedAction);
    const dispatch=useDispatch();
    function increaseValue(){
        dispatch(increment("increased value"))
    }
    function decreaseValue(){
        dispatch(decrement("decreased value"))
    }
    function resetValue(){
        dispatch(reset("reset value"))
    }

 return (
    <>
    <h1>Redux counter component</h1>
      <h1  style={{fontSize:"100px",textAlign:"center"}}>
        {value}
      </h1>
      <h2 style={{ textAlign:"center"}}>
        Performance Action : {action}
        </h2>
        <div style={{ display:"flex", justifyContent:"center" ,gap:"20px"}}>
      <button onClick={()=>{increaseValue()}} >Increment</button>
      <button onClick={()=>{decreaseValue()}} >Decrement</button>
      <button onClick={()=>{resetValue()}} >Reset</button>
        </div>
    </>
  )
}
export default ReduxCounter;
