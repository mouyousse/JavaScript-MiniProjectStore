/**
 * classe pour le mobile qui se déplacera dans le jeu
 * image : l'image de l'objet
 * x : position x
 * y: position y
 * deltax: vitesse déplacement sur l'axe x
 * deltay:vitesse de déplacement sur l'axe y
 */

export default class Mobile {
    image=new Image();
    static Mobile_WIDTH;
    static Mobile_HEIGHT;
    deltaX=0;
    deltaY=0;
    /**
     * constructeur du mobile
     * @param {*position x} x 
     * @param {*position y} y 
     * @param {*vitesse de déplacement sur l'axe x} deltaX 
     * @param {*vitesse de déplacement sur l'axe y} deltaY 
     * @param {*l'image du mobile} MobileImgSrc 
     */
   constructor(x,y,deltaX,deltaY,MobileImgSrc) {
      this.x = x;
      this.y=y;
      this.deltaX=deltaX;
      this.deltaY=deltaY;
      this.image = this.#createImage(MobileImgSrc);
   }
   /**
    * methode pour crée l'image du mobile
    * @param {image a donnée} imageSource 
    * @returns 
    */
    #createImage(imageSource) {
	const newImg = new Image();
  	newImg.src = imageSource;
    this.Mobile_HEIGHT
  	return newImg;
  }
  /**
   * method pour draw le mobile
   * @param {*le context ou se trouvera le mobile} context 
   */
  draw(context){
    context.drawImage(this.image,this.x,this.y);
  }
  /**
   * method pour réaliser le déplacement du mobile
   * @param {la zone ou se trouvera le mobile} canvas 
   */
  move(canvas){
   this.x = Math.max(0, Math.min(canvas.width - this.width, this.x + this.deltaX));
   this.y= Math.max(0, Math.min(canvas.height- this.height, this.y + this.deltaY));

}
      /**
     * methode pour savoir si le mobile touche le panier
     * @param {le panier} obstacle 
     * @returns si le panier attrape un oeuf
     */ 
      collisionwith(obstacle){
    let x2b=this.x+this.width;
    let y2b=this.y+this.height;
    let x2o=obstacle.x+obstacle.width;
    let y2o=obstacle.y+obstacle.height;
    let P1a=Math.max(obstacle.x,this.x);
    let P1b=Math.max(obstacle.y,this.y);
    let P2a=Math.min(x2b,x2o);
    let P2b=Math.min(y2b,y2o);

    if((P1a<P2a) && (P1b<P2b)){
        return true;
    }
    return false;
  }

  get width() {
    return this.image.width;
  }
  get height() {
    return this.image.height;
  }

}
