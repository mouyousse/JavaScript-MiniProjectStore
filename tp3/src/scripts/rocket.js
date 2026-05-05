// la source de l'image à utiliser pour la rocket
import rocketImgSrc from './assets/images/rocket.png';
import Mobile from "./mobile";
/**
 * classe qui représente les Rockets du jeu
 */
export default class Rocket extends Mobile {
    /**
     * constructeur de rocket
     * @param {position x} x 
     * @param {position y} y 
     */
    constructor(x,y){
        super(x,y,6,0,rocketImgSrc)
    }
        /**
     * method pour savoir si l'oeuf a finis son parcours
     * @returns si l'oeuf a finis
     */
    ended(canvas){
        if(this.x+this.width>=canvas.width+this.width){
            return true;
        }
        return false;
    }

    /**
   * method pour réaliser le déplacement du mobile
   * @param {la zone ou se trouvera le mobile} canvas 
   */
    move(canvas){
   this.x = Math.max(0, Math.min(canvas.width, this.x + this.deltaX));
   this.y= Math.max(0, Math.min(canvas.height- this.height, this.y + this.deltaY));

}

}