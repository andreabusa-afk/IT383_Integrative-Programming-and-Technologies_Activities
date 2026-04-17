import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-admin',
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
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
