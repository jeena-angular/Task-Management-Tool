import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']   
})
export class Login {
  username = '';
  password = '';
  msg = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.msg = '';
    this.auth.login(this.username.trim(), this.password.trim()).subscribe(success => {
      if (success) {
        this.router.navigateByUrl('/tasks');
      } else {
        this.msg = 'Invalid username or password';
      }
    });
  }
}
