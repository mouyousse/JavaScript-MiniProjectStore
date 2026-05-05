import '../assets/style/app.css';
import '../assets/style/productList.css';
import Produit from '../components/produit.component.jsx';
const Listeproduit = ({Products,filtre,setfiltre,handlefiltre,handlechange}) => {
    console.log( handlefiltre());
    const Produits= handlefiltre().map(elt=>{
        return <Produit key={elt.id} image={elt.image} weight={elt.weight} name={elt.name} description={elt.description} price={elt.price} stock={elt.stock} id={elt.id} handlechange={handlechange} prod={elt}/>
    })
  return (
   <div className="productList"><div><h4>Boutique</h4><input className="filter" value={filtre} onChange={(e) => setfiltre(e.target.value)}/>{Produits}</div></div>
  );
}
export default Listeproduit;
