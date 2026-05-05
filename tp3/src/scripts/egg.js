// class mobile 
import Mobile from "./mobile";
import {imageegg} from "./dataegg";
//import randomimg from "./dataegg";
/**
 * classe qui représente les oeufs du jeu
 */

export default class Egg extends Mobile{
    /**
     * constructeur de l'oeuf 
     * randomimg() est une image aléatoire choisis dans dataegg
     * @param {position x} x 
     * @param {position y} y 
     */
    constructor(x,y){
        super(x,y,0,4,imageegg[Math.floor(Math.random() * 3)].path);
    }
    /**
     * method pour savoir si l'oeuf a finis son parcours
     * @returns si l'oeuf a finis
     */
    ended(canvas){
        if(this.y+this.height>=canvas.height){
            return true;
        }
        return false;
    }



}