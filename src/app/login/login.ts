import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  FormLogin!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private serviceauth: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.FormLogin = this.fb.group({
      username: this.fb.control(null, [Validators.required, Validators.minLength(4)]),
      password: this.fb.control(null, Validators.required),
    });
  }

  protected handeLoginCustomer() {
    console.log(this.FormLogin.value);
    let username = this.FormLogin.value.username;
    let password = this.FormLogin.value.password;

    this.serviceauth.login(username, password).subscribe({
      next: (data) => {
        console.log('Succès', data);
        this.serviceauth.loadProfile(data);
        this.router.navigateByUrl('/admin');
      },
      error: (err) => {
        console.log('Erreur', err);
      },
    });
  }
}
