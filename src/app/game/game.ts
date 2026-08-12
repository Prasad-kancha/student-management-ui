import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './game.html',
  styleUrls: ['./game.css'],
})
export class Game {
  secretnumber = Math.floor(Math.random()* 10 )+1;
  guess: number | null=null;
  message='';
  attempts=0;
  gameOver=false;
  checkGuess():void{
    if(this.guess===null || this.guess< 1 || this.guess>10 ){
      this.message='please enter a number between 1 and 10.';
      return;
    }
    this.attempts++;
    if(this.guess=== this.secretnumber){
      this.message=`correct you guessed it in ${this.attempts} attemts`;
      this.gameOver=true;
    }else if(this.guess< this.secretnumber){
      this.message='too low try again';
    }else{
      this.message='too high try again';
    }
  }
  resetGame():void{
    this.secretnumber=Math.floor(Math.random()*10)+1;
    this.guess=null;
    this.message='';
    this.attempts=0;
    this.gameOver=false;
  }
}
