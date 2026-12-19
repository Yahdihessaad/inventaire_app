import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Ajouter from './ajoute'
import Modifier from './modifier'
import Produitslist from './produitslist'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand bg-body-tertiary mb-4">
        <div className="container">
          <span className="navbar-brand">Inventaire</span>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Les produits</Link>
            <Link className="nav-link" to="/ajouter">Ajouter produit</Link>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Produitslist />} />
          <Route path="/ajouter" element={<Ajouter />} />
          <Route path="/modifier/:id" element={<Modifier />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
