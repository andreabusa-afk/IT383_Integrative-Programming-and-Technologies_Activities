import { Injectable } from '@angular/core';
import { usersModel } from '../Models/usersModel';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class User {
  private userList: usersModel[] = [
    { username: 'andrea', email: 'andrea@gmail.com', password: 'andrea123', type: 'admin'},
    { username: 'busa', email: 'busa@gmail.com', password: 'busa123', type: 'user'}
  ];
  searchUsers(searchText: string): Observable<usersModel[]> {
    return of(this.userList).pipe(
      map(users => 
        users.filter(user =>
          user.username.toLowerCase().includes(searchText.toLowerCase()) ||
          user.email.toLowerCase().includes(searchText.toLowerCase())
        )
      )
    );
  }
  updateUser(index: number, updatedUser: usersModel) {
    this.userList[index] = updatedUser;
  }
  deleteUser(index: number) {
    this.userList.splice(index, 1);
  }
  getUsers(): Observable<usersModel[]> {
    return of(this.userList);
  }
  addUser(user: usersModel) {
    this.userList.push(user);
  }
}