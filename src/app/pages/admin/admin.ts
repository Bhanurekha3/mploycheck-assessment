import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';

import { UserService } from '../../services/user';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class Admin implements OnInit {

  users: any[] = [];
  role: string | null = '';
  isLoading: boolean = false;
  successMessage: string = '';

  newUser = {
    id: 0,
    name: '',
    role: 'General User'
  };

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.role = this.authService.getRole();
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;

    this.userService.getRecords().subscribe(data => {
      this.users = data;
      this.isLoading = false;
      this.cdr.detectChanges();
    });
  }

  addUser() {

    if (!this.newUser.id || !this.newUser.name) {
      alert("Fill all fields");
      return;
    }

    this.isLoading = true;

    this.userService.addUser(this.newUser).subscribe(() => {

      this.successMessage = "User added successfully!";
      this.autoHideMessage();

      this.newUser = { id: 0, name: '', role: 'General User' };
      this.loadUsers();
    });
  }

  deleteUser(id: number) {

    this.isLoading = true;

    this.userService.deleteUser(id).subscribe(() => {

      this.successMessage = "User deleted successfully!";
      this.autoHideMessage();

      this.loadUsers();
    });
  }

  autoHideMessage() {
    setTimeout(() => {
      this.successMessage = '';
      this.cdr.detectChanges();
    }, 2000);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

}