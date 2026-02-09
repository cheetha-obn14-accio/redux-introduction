import { INCGOLD,INCSILVER,INCBRONZE } from "../actions/actionTypes";


let intialState = {
    gold: 0,
    silver:0, 
    bronze: 0
}

// window.gold = 100
function counterObjReducer(state=intialState, action){
   
    if(action.type == INCGOLD){
        return {...state, gold: state.gold+1}
    }
    else if(action.type == INCSILVER){
         return {...state, silver: state.silver+1}
    }
     else if(action.type == INCBRONZE){
         return {...state, bronze: state.bronze+1}
    }
    else{
        return state
    }

}

export default counterObjReducer