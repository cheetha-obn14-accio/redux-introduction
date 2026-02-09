import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { incGold,incSilver,incBronze } from "../redux/actions/counterObjectActions";


const CounterObj = () =>{
  let x = useSelector(state => state.obj)
  console.log(x)

  const dispatch = useDispatch()

    return(
        <div>
            <h1> {x.gold} | {x.silver} | {x.bronze} </h1>
            <button onClick={()=>dispatch(incGold())}> Inc Gold </button>
            <button onClick={()=>dispatch(incSilver())}> Inc Silver </button>
            <button onClick={()=>dispatch(incBronze())}> Inc Bronze </button>
        </div>
    )
}

export default CounterObj