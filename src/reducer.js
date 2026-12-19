import { PRODUIT_ACTIONS } from "./types";

const initialisationState=[]
export default function produitreducer(state=initialisationState,action) {
    switch (action.type) {
        case PRODUIT_ACTIONS.AJOUTER_PRODUIT:
            return [...state,action.payload]
        case PRODUIT_ACTIONS.DELETE_PRODUIT:
            return state.filter((p)=>p.id!==action.payload)
        case PRODUIT_ACTIONS.MODIFIER_PRODUIT:
            return state.map((p)=>p.id===action.payload.id?{...p,...action.payload}:p);
        default:
            return state;
    }
}
