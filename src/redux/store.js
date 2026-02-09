import { createStore, combineReducers } from "redux";

import counterReducer from "./reducer/counterReducer.js";
import counterObjReducer from "./reducer/counterObjReducer.js"

// step 4 and the master step

const rootReducer = combineReducers({
    counter: counterReducer, 
    obj : counterObjReducer

})


const store = createStore(rootReducer )
//  counterReducer()

// counterReducer(0 , {type: "INCREMENT", payload: 50}) => 1
// {a: 0 , b:10, c:30}


export default store