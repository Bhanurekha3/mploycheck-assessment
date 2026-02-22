import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  userId: string = '';
  password: string = '';
  role: string = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  onLogin() {

    if (!this.userId || !this.password || !this.role) {
      alert('Please fill all fields');
      return;
    }

    // Save role in lowercase (already lowercase from dropdown)
    this.authService.login(this.role);

    if (this.role === 'admin') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/dashboard']);
    }

  }

}
