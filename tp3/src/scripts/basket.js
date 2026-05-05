/**
 * classe pour le panier qui se trouvera dans le jeu
 * image : l'image de l'objet
 */
// la source de l'image à utiliser pour le panier
import basketImgSrc from './assets/images/basket.png';
import Mobile from "./mobile";

export default class Basket extends Mobile{
    moving=false;

    /**
     * constructeur du panier
     * @param {*position x} x 
     * @param {*position y} y 
     * @param {*vitesse de déplacement sur l'axe x} deltaX 
     * @param {*vitesse de déplacement sur l'axe y} deltaY 
     * @param {*l'image du mobile} MobileImgSrc 
     */
   constructor(x,y,deltaX,deltaY) {
        super(x,y,deltaX,deltaY,basketImgSrc);
   }
   /**
    * method pour se déplacer a gauche
    */
    moveLeft() {              
   this.deltaX =  - 10;   // le déplacement se fera vers la gauche, par pas de 10px
   this.moving=true;
    }
     /**
    * method pour se déplacer a droite
    */
    moveRight() {
   this.deltaX =  + 10;   // le déplacement se fera vers la droite, par pas de 10px
   this.moving=true;
    }
     /**
    * method pour se déplacer en bas
    */
    moveDown() {              
   this.deltaY =  + 10;   // le déplacement se fera vers la gauche, par pas de 10px
   this.moving=true;
    }
     /**
    * method pour se déplacer en haut
    */
    moveUp() {
   this.deltaY =  - 10;   // le déplacement se fera vers la droite, par pas de 10px
   this.moving=true;
    }
     /**
    * method pour arreter de se deplacer
    */
    stopMoving() {
   this.deltaX = 0;
   this.deltaY= 0;
   this.moving=false;
    }
    /**
     * methode pour gerer les déplacements
     * @param {touche pressé} keyManager 
     */
    handleMoveKeys(keyManager) {
   this.stopMoving();    // on réinitialise les déplacements
   if (keyManager.left)  // touche flèche gauche pressée ?
      this.moveLeft();
   if (keyManager.right) // touche flèche droite pressée ?
      this.moveRight();
   if (keyManager.down)  // touche flèche gauche pressée ?
      this.moveDown();
   if (keyManager.up) // touche flèche droite pressée ?
      this.moveUp();
}

   
}
