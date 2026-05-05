import Listeproduit from '../components/listeproduit.component.jsx';
import Panier from '../components/panier.component.jsx';
import '../assets/style/app.css';
import dataProduct from "../data/products.js";
import { useState } from 'react';
import { useEffect } from 'react';
const App = () => {

    const [produitslist,setproduitliste]=useState(dataProduct);
    const[productscart,setproductscart]=useState([]);
    const [filtre,setfiltre]=useState("");
    const [weight,setweight]=useState(0);
    const [price,setprice]=useState(0);
   useEffect(()=>{
      updateweightprice();
    },[productscart]);
const handlefiltre=()=>{
  const filtred=produitslist.filter(produit => {
    if (filtre == "") {
      return true;
    }
    return produit.name.toLowerCase().includes(filtre.toLowerCase());
  });
  return filtred;
}
      
    
  const addproductstocart=(prod,target)=>{
   
    let produit=productscart.find((elt)=>{
      return elt.id==prod.id;
    });
     const prolist=produitslist.find((elt)=>{
      return elt.id==prod.id;
    });
    if(!produit){
      productscart.push(
      {id:prod.id,weight:prod.weight,name:prod.name,description:prod.description,image:prod.image,price:prod.price,stock:prod.stock,quantity:0,stock:prod.stock}
   );
    produit=productscart.find((elt)=>{
      return elt.id==prod.id;
    })
    }
    if(target==undefined || target.value>produit.quantity){
          if(prolist.stock>0){
            prolist.stock--;
           produit.quantity++;
        }
      
    }
    else{
      produit.quantity--;
      prolist.stock++;

    }

    setproduitliste(produitslist);
    console.log(prod.id);
    setproductscart([...productscart]);
  }
  const updateweightprice=()=>{
    let weighttotal=0;
    let pricetotal=0;
     productscart.map((elt)=>{
          weighttotal+=elt.weight*elt.quantity;
          pricetotal+=elt.price*elt.quantity;
      });
       console.log(productscart);
      setprice(pricetotal);
      setweight(weighttotal);
  }
  return (
    <div><Listeproduit Products={produitslist} filtre={filtre} setfiltre={setfiltre} handlefiltre={handlefiltre} handlechange={addproductstocart}/>
    <Panier products={productscart} setproductscart={setproductscart} produitslist={produitslist} setproduitliste={setproduitliste} handlechange={addproductstocart} weight={weight} price={price} updateweightprice={updateweightprice}/></div>
  );
}
export default App;
