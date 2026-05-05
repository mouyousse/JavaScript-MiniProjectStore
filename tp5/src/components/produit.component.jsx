import '../assets/style/product.css';
import '../assets/style/app.css';
import paniersrc from '../assets/images/panier.jpg';
import { useState } from 'react'
const Produit = ({image,weight,name,description,price,stock,id,handlechange,prod}) => {


  
  return (
    <div className="product">
    <div className='info'>
    <div className="name">{name}</div>
     <span className="description">{description}</span>
     </div>
    <span className="weight">{weight}</span>
    <div className="imageProduit"><img src={image}/></div>   
    <div className="stock" id={id}>
        <div>qté</div>
        <span>{stock}</span>
    </div>
    <span className="price">{price}</span>
    <img className="button" src={paniersrc} onClick={( )=>{handlechange(prod);
    }}/>
    </div>
  );
}
export default Produit;
