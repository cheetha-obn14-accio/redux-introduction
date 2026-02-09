import { INCREMENT,DECREMENT,RESET } from "./actionTypes.js";

// step 2:

// action creator => Pure function 

export function increment(v=1){

    return {
        type: INCREMENT,
        payload: v
    }
}

export function decrement(){

    return {
        type: DECREMENT
    }
}

export function reset(){

    return {
        type: RESET
    }
}