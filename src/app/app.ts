import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('activity1');
  username: String = '';
  email: String = '';
  password: String = '';
  answer: String = '';
  isLoggedIn = false;
  hasAnswer = false;
  submitLogin(){
    if(this.username =='Andrea Busa' && this.email=='andrea.busa@evsu.edu.ph' && this.password=='andrea123'){
      this.answer = "Login Successful";
      this.hasAnswer = true;
      console.log(this.answer);
      this.isLoggedIn = true;
    } else{
      this.answer = "Invalid Credentials";
      this.hasAnswer = true;
      console.log(this.answer);
      this.isLoggedIn = false;
    }
  }
  logout(){
    this.isLoggedIn = false;
    this.email = '';
    this.username = '';
    this.password = '';
    this.answer = '';
  }
}
