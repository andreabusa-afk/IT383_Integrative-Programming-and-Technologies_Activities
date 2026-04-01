import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Admin } from './pages/admin/admin';
import { Users } from './pages/users/users';
import { usersModel } from './Models/usersModel';
import { User } from './services/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule, Admin, Users, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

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
  wantRegister = false;

  type: string = '';
  successfulRegister = false;
  isEditing = false;
  editIndex: number | null = null;
  submitted = false;
  filteredUsers: usersModel[] = [];
  private fb = inject(FormBuilder);
  private userService = inject(User);
  public loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
    email: ['', [Validators.required, Validators.email]]
  });
  ngOnInit() {
    this.userService.getUsers().subscribe(users => {
      this.filteredUsers = users;
    });
  }
  submitLogin() {
    this.submitted = true;
    if (this.loginForm.invalid) { return; }

    const email = this.loginForm.get("email")?.value;
    const password = this.loginForm.get("password")?.value;
    const username = this.loginForm.get("username")?.value;

    const login = this.filteredUsers.find(user =>
      user.username === username &&
      user.email === email &&
      user.password === password
    );

    if (login) {
      this.wantLogin = false;
      this.wantRegister = false;
      this.type = login.type;
      this.hasLogin = true;
    } else {
      this.hasAnswer = true;
      this.answer = "Invalid!";
    }
  }
  logout() {
    this.wantLogin = true;
    this.wantRegister = false;
    this.answer = "Successfully logged out";
    this.hasAnswer = true;
    this.type = '';
    this.hasLogin = false;
  }
  login() {
    this.wantLogin = true;
    this.wantRegister = false;
  }
  register() {
    this.wantLogin = false;
    this.wantRegister = true;
  }
  submitRegister() {
    if (!this.usernameReg || !this.emailReg || !this.passwordReg) {
      this.answer = "Invalid Credentials / Cannot be empty";
      this.hasAnswer = true;
      return;
    }
    const exists = this.filteredUsers.find(user =>
      user.username === this.usernameReg &&
      user.email === this.emailReg
    );
    if (exists) {
      this.answer = "Already has an account.";
      this.hasAnswer = true;
    } else {
      const newUser: usersModel = {
        username: this.usernameReg,
        email: this.emailReg,
        password: this.passwordReg,
        type: "user"
      };
      this.userService.addUser(newUser);
      this.reloadUsers();
      this.answer = "User Registered";
      this.successfulRegister = true;
      this.userService.getUsers().subscribe(users => {
        this.filteredUsers = users;
      });
    }
  }
  searchUser(searchText: string) {
    this.userService.searchUsers(searchText).subscribe(result => {
      this.filteredUsers = result;
    });
  }
  editUser(user: usersModel, index: number) {
    this.isEditing = true;
    this.editIndex = index;
    this.usernameReg = user.username;
    this.emailReg = user.email;
    this.passwordReg = user.password;
  }
  updateUser() {
    if (this.editIndex === null) return;
    const updatedUser: usersModel = {
      username: this.usernameReg,
      email: this.emailReg,
      password: this.passwordReg,
      type: "user"
    };
    this.userService.updateUser(this.editIndex, updatedUser);
    this.isEditing = false;
    this.editIndex = null;
    this.answer = "User Updated";
    this.hasAnswer = true;
    this.reloadUsers();
  }
  deleteUser(index: number) {
    this.userService.deleteUser(index);
    this.answer = "User Deleted";
    this.hasAnswer = true;
    this.reloadUsers();
  }
  reloadUsers() {
    this.userService.getUsers().subscribe(users => {
      this.filteredUsers = users;
    });
  }
}