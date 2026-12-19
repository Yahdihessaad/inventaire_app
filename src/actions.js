import { PRODUIT_ACTIONS } from "./types";

export const ajouProd=(produit) =>({
    type:PRODUIT_ACTIONS.AJOUTER_PRODUIT,
    payload:produit
})
export const supprimerProd=(id) =>({
    type:PRODUIT_ACTIONS.DELETE_PRODUIT,
    payload:id
})
export const modifierProd=(produit) =>({
    type:PRODUIT_ACTIONS.MODIFIER_PRODUIT,
    payload:produit
})
