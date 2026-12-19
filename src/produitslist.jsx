import { useSelector,useDispatch } from "react-redux";
import { supprimerProd } from "./actions";
import { useNavigate } from "react-router-dom";

export default function Produitslist(){
    const produits = useSelector(state=>state);
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const total = produits.reduce((somme,p)=> somme + (p.prix * p.quantite),0)

    return(
       <div>
        <div className="card">
            <div className="card-body">
                <h2 className="mb-3">Liste des produits</h2>

                <table className="table table-striped table-bordered align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Nom</th>
                            <th>Prix</th>
                            <th>Quantité</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {produits.map((produit) => (
                            <tr key={produit.id}>
                                <td>{produit.id}</td>
                                <td>{produit.nom}</td>
                                <td>{produit.prix}</td>
                                <td>{produit.quantite}</td>
                                <td>
                                    <button className="btn btn-sm btn-danger" onClick={() => dispatch(supprimerProd(produit.id))}>Supprimer</button>

                                    <button className="btn btn-sm btn-warning ms-2" onClick={()=>navigate(`/modifier/${produit.id}`)}>Modifier</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        <div className="card card-body mt-3">
            <h4 className="mb-0">Valeur totale de l'inventaire : {total.toFixed(2)} DT</h4>
        </div>
       </div>
    )
}
