import '../assets/style/app.css';
import '../assets/style/cart.css'
import Panierproduct from '../components/panierproduct.component.jsx';
import { useEffect, useState } from 'react';
const Panier = ({products,setproductscart,produitslist,setproduitliste,handlechange,weight,price,updateweightprice}) => {

   const handlesupp=(name)=>{
   const prodcart = products.find(p => p.name == name);
   const prodlist = produitslist.find(p => p.name == name);
   const stockbase=prodcart.stock;
   
  if (prodcart) {
    const updatedProducts = products.filter(p => p.name !== name);
    prodlist.stock=stockbase;
    setproduitliste(produitslist);
    setproductscart(updatedProducts);

  }
  };
  console.log(weight);
     let  productscart=products.map(elt=>{
     
        return <Panierproduct key={elt.id} image={elt.image} name={elt.name} quantity={elt.quantity} handlesupp={handlesupp} stock={elt.stock} handlechange={handlechange} prod={elt}/>;
    });
  return (
    <div className="cart"><h4>Panier</h4><div className='weight'>{weight}</div><div>{productscart}</div><div className="total"><p>total commande: {price} €</p></div></div>
  );
}
export default Panier;
