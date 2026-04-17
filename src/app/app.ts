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
  wantProfile = false;
  newUsers: usersModel[] = [];
  userList: usersModel[] = [
    { username: 'andrea', email: 'andrea@gmail.com', password: 'andrea123', type: 'admin'},
    { username: 'busa', email: 'busa@gmail.com', password: 'busa123', type: 'user'}
  ];
  profileView(){
    this.wantProfile = true;
  }
  private fb = inject(FormBuilder);
  public loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
    email: ['', [Validators.required, Validators.email]]
  });
  public registerForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]]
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
    this.loginForm.reset();
    this.submitted = false;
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
    this.submitted = true;
    if (this.registerForm.invalid) { 
      this.answer = "Invalid Credentials / Cannot be empty";
      this.hasAnswer = true;
      return;
    }
    const username = this.registerForm.get("username")?.value?.trim();
    const email = this.registerForm.get("email")?.value?.trim();
    const password = this.registerForm.get("password")?.value?.trim();
    const registeredUsers = this.userList.find(
      user => user.username === username && user.email === email
    );
    if(registeredUsers) {
      this.answer = 'Already has an account.';
      this.hasAnswer = true;
    } else {
      const newUser: usersModel = {
        username: username!,
        email: email!,
        password: password!,
        type: "user"
      };

      this.userList.push(newUser);

      this.answer = "User Registered";
      this.successfulRegister = true;

      // reset form after success
      this.registerForm.reset();
      this.submitted = false;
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