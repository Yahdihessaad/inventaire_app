import { legacy_createStore as createStore } from "redux";
import produitreducer from "./reducer";
const store = createStore(produitreducer);
export default store ;
