import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {increment, decrement, reset} from "../redux/actions/counterActionCreator"


const Counter = () =>{
  let x = useSelector(state => state.counter)

  const dispatch = useDispatch()

    return(
        <div>
            <h1> {x} </h1>
            <button onClick={()=>dispatch(increment())}> Inc </button>
            <button onClick={()=>dispatch(decrement())}> Dec </button>
            <button onClick={()=>dispatch(reset())}> Reset </button>
        </div>
    )
}

export default Counter