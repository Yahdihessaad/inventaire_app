import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouProd } from "./actions";

export default function Ajouter(){

    const dispatch = useDispatch();
    const navigate=useNavigate();
    const produits = useSelector(state=>state);

    const [nom,setnom]=useState("")
    const [prix,setprix]=useState("")
    const [quantite,setquantite]=useState("")

    function produitAjouter(e){
       e.preventDefault();
        const nouveauId = produits.length > 0
    ? Math.max(...produits.map(p => p.id)) + 1
    : 1;

        const nouveauProduit ={
            id:nouveauId,
            nom:nom,
            prix:Number(prix),
            quantite:Number(quantite),
        }
        dispatch(ajouProd(nouveauProduit))
        navigate('/')
    }

    return(
        <>
        <h2 className="mb-3">Ajouter un produit</h2>
        <form onSubmit={produitAjouter} className="card card-body">
            <div className="mb-3">
                <label className="form-label">Nom</label>
                <input type="text" className="form-control" value={nom} onChange={(e)=>setnom(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Prix</label>
                <input type="number" className="form-control" value={prix} onChange={(e)=>setprix(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Quantité</label>
                <input type="number" className="form-control" value={quantite} onChange={(e)=>setquantite(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary">Ajouter le produit</button>
        </form>
        </>
    );
}
