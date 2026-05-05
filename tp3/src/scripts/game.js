
import Basket from './basket';
import Egg from './egg';
import KeyManager from './keyManager';
import Mobile from './mobile';
import Rocket from './rocket';
//classe de jeu game pour gérer la logique de jeu le score est un attribut ainsi que l'intervalle et le timer
export default class Game {

   #canvas;
   basket;
   requete;
   intervalle=1000;
   timeregg=null;
   timerrocket=null;
   score=0;
   vie=3;

  /**
   * constructeur du game avec les oeufs les rockets le canvas la requete d'animation le contexte et init basket qui ajoute le panier puis la gestion des touches
   * @param {le canvas} canvas 
   */
   constructor(canvas) {
      this.#canvas = canvas;
      this.eggs=[];
      this.rockets=[];
      this.lifes=document.querySelectorAll('#lifes img');
      this.requete=null;
      this.contexte=this.#canvas.getContext('2d');
      this.initbasket();
      this.keyManager = new KeyManager();
   }

   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }
/* start the animation or stop it if previously running */
  startAndStop() {
    if(this.requete==null){
      this.requete= window.requestAnimationFrame(this.animate.bind(this));
      this.timeregg=setInterval(this.initegg.bind(this),this.intervalle);
      this.timerrocket=setInterval(this.initrocket.bind(this),this.intervalle);
    }
    else{
      window.cancelAnimationFrame(this.requete);
      this.requete=null;
      clearInterval(this.timeregg);
      clearInterval(this.timerrocket)
    }
    
  }
  /**
   * methode d'animation
   */
  animate(){
    //bouge le panier
    this.intervalle++;
     this.contexte.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.basket.handleMoveKeys(this.keyManager);
    this.basket.move(this.canvas);
    this.basket.draw(this.contexte);
      this.eggs.map((elt)=>{
      elt.move(this.canvas); 
        if(elt.collisionwith(this.basket)){
        this.score+=100;
        this.scored();
        this.eggs.splice(this.eggs.indexOf(elt), 1) ;
      }
      else {
        elt.draw(this.contexte) ;
      }
        if(elt.ended(this.canvas)){
            this.eggs.splice(this.eggs.indexOf(elt), 1) ;
        }
    });
      this.rockets.map((elt)=>{
        elt.move(this.canvas); 
        if(elt.collisionwith(this.basket)){
        this.score-=500;
        this.scored();
        this.vie--;
        this.lifes[this.vie].style.display='none';
        this.rockets.splice(this.rockets.indexOf(elt), 1) ;
      }
      else {
        elt.draw(this.contexte) ;
      }
      this.eggs.map((elt1)=>{
        if(elt1.collisionwith(elt)){
        this.eggs.splice(this.eggs.indexOf(elt1), 1) ;
      }
        });
      if(elt.ended(this.canvas)){
            elt.x=
            this.rockets.splice(this.rockets.indexOf(elt), 1) ;
        }
      });
      if(this.vie>0){
    this.requete = window.requestAnimationFrame(this.animate.bind(this));
      }
      else{
        alert("perdu");
      }
  }
  /**
   * method pour mettre a jour le score dans le html
   */
  scored(){
     let scorestr=document.getElementById("score");
     scorestr.textContent=this.score;
  }
  /**
   * method pour init le panier
   */
  initbasket(){
    this.basket=new Basket(40,50,0,0);
  }
  /**
   * method pour init les eggs avec un taux de chance de 0.75
   */
    initegg(){
   if(Math.random()<0.75){
     this.eggs.push(new Egg(Math.floor(Math.random()*this.canvas.width),0));
   }
  }
   /**
   * method pour init les rockets avec un taux de chance de 0.5
   */
  initrocket(){
   if(Math.random()<0.5){
     this.rockets.push(new Rocket(0,Math.floor(Math.random()*this.canvas.height)));
   }
  }
  /**
   * method pour quand une touche est pressée
   * @param {l'evenement de mouvement} event 
   */
   keyDownActionHandler(event) {
     switch (event.key) {
         case "ArrowLeft":
         case "Left":
             this.keyManager.leftPressed();
             break;
         case "ArrowRight":
         case "Right":
             this.keyManager.rightPressed();
             break;
         case "ArrowDown":
         case "Down":
             this.keyManager.downPressed();
             break;
         case "ArrowUp":
         case "Up":
             this.keyManager.upPressed();
             break;
         default: return;
     }
     event.preventDefault();
  }
   /**
   * method pour quand une touche est relachée
   * @param {l'evenement de mouvement} event  
   */
  keyUpActionHandler(event) {
   switch (event.key) {
      case "ArrowLeft":
      case "Left":
         this.keyManager.leftReleased();
         break;
      case "ArrowRight":
      case "Right":
         this.keyManager.rightReleased();
         break;
      case "ArrowDown":
      case "Down":
         this.keyManager.downReleased();
         break;
      case "ArrowUp":
      case "Up":
         this.keyManager.upReleased();
         break;
      default: return;
   }
   event.preventDefault();
}
}



