import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate ,useParams} from "react-router-dom";
import { modifierProd } from "./actions";

export default function Modifier(){
    const {id}=useParams();
    const dispatch = useDispatch();
    const navigate=useNavigate();
    const produits = useSelector(state=>state);
    const produit = produits.find((p)=>p.id===Number(id))

    const [nom,setnom]=useState(produit?.nom ?? "")
    const [prix,setprix]=useState(produit?.prix ?? "")
    const [quantite,setquantite]=useState(produit?.quantite ?? "")

    function produitModifier(e){
        e.preventDefault();
        dispatch(modifierProd({
            id:Number(id),
            nom,
            prix:Number(prix),
            quantite:Number(quantite),
        }))
        navigate('/')
    }

    if (!produit) {
        return <p>Produit introuvable</p>;
    };

    return(
        <>
        <h2 className="mb-3">Modifier le produit</h2>
        <form onSubmit={produitModifier} className="card card-body">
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
            <button type="submit" className="btn btn-primary">modifier le produit</button>
        </form>
        </>
    );
}
