import { INCGOLD, INCBRONZE, INCSILVER } from "./actionTypes";

const incGold = ()=>{

    return{
        type: INCGOLD
    }
}

const incSilver = ()=>{

    return{
        type: INCSILVER
    }
}

const incBronze = ()=>{

    return{
        type: INCBRONZE
    }
}

export {incGold,incSilver,incBronze}