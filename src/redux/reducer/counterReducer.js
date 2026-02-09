import { INCREMENT, DECREMENT, RESET } from "../actions/actionTypes.js";

// this inslogic of actions => step 3

let initialValue = 0 

// {gold:0, s: b: 0}

function counterReducer(state=initialValue, action) {
  switch (action.type) {
    case INCREMENT:
      return state + action.payload;
    case DECREMENT:
      return state - 1;
    case RESET:
      return initialValue;

    default : 
     return state
  }
}

// counterReducer()
// counterReducer(0 , {type: "INCREMENT", payload:50})

export default counterReducer
