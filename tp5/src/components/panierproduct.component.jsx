import '../assets/style/app.css';
import corbeille from '../assets/images/poubelle.jpg';
const Panierproduct = ({image,name,quantity,handlesupp,stock,handlechange,prod}) => {

  
  return (
   <div className='product' id={name}>{name}<div className="imageProduit" ><img src={image}/></div><input type="number" value={quantity} min="1" max={stock} onChange={(e)=>handlechange(prod,e.target)}/><img src={corbeille} className='button' onClick={(e)=>handlesupp(name)}/></div>
  );
}
export default Panierproduct;
