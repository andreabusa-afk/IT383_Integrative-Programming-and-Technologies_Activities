import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-users',
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
wantProfile = false;
wantDashboard = true;
viewProfile(){
  this.wantProfile = true;
  this.wantDashboard = false;
}
viewDashboard(){
  this.wantProfile = false;
  this.wantDashboard = true;
}
}
