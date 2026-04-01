import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Admin } from './pages/admin/admin';
import { Users } from './pages/users/users';
import { usersModel } from './Models/usersModel';
// interface UsersInfo {
//   email: string;
//   password: string;
//   type: string;
//   username: string;
// }

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule, Admin, Users, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('activity1');
  username: string = '';
  email: string = '';
  password: string = '';
  usernameReg: string = '';
  emailReg: string = '';
  passwordReg: string = '';
  answer: string = '';
  hasAnswer = false;
  wantLogin = true;
  hasLogin = false;
  type: string = '';
  typeReg = '';
  wantRegister = false;
  successfulRegister = false;
  submitted = false;
  usersInfo: any;
  newUsers: usersModel[] = [];
  userList: usersModel[] = [
    { username: 'andrea', email: 'andrea@gmail.com', password: 'andrea123', type: 'admin'},
    { username: 'busa', email: 'busa@gmail.com', password: 'busa123', type: 'user'}
  ];
  private fb = inject(FormBuilder);
  public loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
    email: ['', [Validators.required, Validators.email]]
  });
  submitLogin(){
    this.submitted = true;
    if (this.loginForm.invalid){ return; }
    const email = this.loginForm.get("email")?.value;
    const password = this.loginForm.get("password")?.value;
    const username = this.loginForm.get("username")?.value;
    const login = this.userList.find(user => user.username === username && user.email === email && user.password === password);
    if(login){
      this.wantLogin = false;
      this.wantRegister = false;
      this.type = login.type;
      this.hasLogin = true;
    } else {
      this.hasAnswer = true;
      this.hasLogin = false;
      this.answer = "Invalid!";
    }
  }
  // submitLogin(){
  //   if(this.email.length == 0 || this.username.length == 0 || this.password.length == 0){
  //     this.hasAnswer = true;
  //     this.answer = "Empty Credentials";
  //   }else{
  //     const login = this.userList.find(user => user.username === this.username && user.email === this.email && user.password === this.password);
  //     if(login){
  //       this.wantLogin = false;
  //       this.wantRegister = false;
  //       this.type = login.type;
  //       this.hasLogin = true;
  //     } else {
  //       this.hasAnswer = true;
  //       this.hasLogin = false;
  //       this.answer = "Invalid!";
  //     }
  //   }
  // }
  logout(){
    this.wantLogin = true;
    this.wantRegister = false;
    this.answer = "Successfully logged out";
    this.hasAnswer = true;  
    this.type = '';
    this.email = '';
    this.password = '';
    this.username = '';
    this.emailReg = '';
    this.passwordReg = '';
    this.usernameReg = '';
    this.hasLogin = false;
  }
  login(){
    this.wantLogin = true;
    this.wantRegister = false;
  }

  register(){
    this.wantLogin = false;
    this.wantRegister = true;
  }

  submitRegister(){
    if(this.emailReg.length == 0 || this.usernameReg.length == 0 || this.passwordReg.length == 0){
      this.answer = "Invalid Credentials / Cannot be empty";
      this.hasAnswer = true;
    } else {
      const registeredUsers = this.userList.find(user => user.username === this.usernameReg && user.email === this.emailReg);
      if(registeredUsers) {
        this.answer = 'Already has an account.';
        this.hasAnswer = true;
      } else{
        this.answer = "User Registered";
        this.successfulRegister = true;
        this.loadTableValues();
      }
    }
    
  }
  loadTableValues(){
    const validUsers: usersModel = {
      username: this.usernameReg,
      email: this.emailReg,
      password: this.passwordReg,
      type: "user"
    };
    this.userList.push(validUsers);
  }
}