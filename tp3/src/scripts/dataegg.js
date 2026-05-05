//liste de toutes les image de egg
import Blue from './assets/images/blue-egg.png';
import Green from './assets/images/green-egg.png';
import Yellow from './assets/images/yellow-egg.png';

export const imageegg=[
         {nom:"blue",path:Blue,value:1},
         {nom:"green",path:Green,value:2},
         {nom:"yellow",path:Yellow,value:3}
    ];
    /**
     * method pour retourner une image aléatoire de dataegg
     * @returns une image aléatoire
     */
 let randomimg=()=>{
     return imageegg[Math.floor(Math.random() * 3)].path;
}