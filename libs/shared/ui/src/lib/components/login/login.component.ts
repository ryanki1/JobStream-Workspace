import { Component, inject, OnInit } from '@angular/core';
// eslint-disable-next-line @nx/enforce-module-boundaries
import {
  AuthService,
  LoginRequest,
} from '@jobstream-workspace/shared/api-types';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { USER_ROLES } from '@jobstream-workspace/shared/api-types';
// eslint-disable-next-line @nx/enforce-module-boundaries
import type { UserRole } from '@jobstream-workspace/shared/api-types';

@Component({
  selector: 'lib-login',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {

  public readonly fb = inject(FormBuilder);
  public form!: FormGroup;
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private role: UserRole = USER_ROLES.Admin;

  ngOnInit() {
    this.role = this.route.snapshot.data['role'];
    this.form = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required],
      role: [this.role === USER_ROLES.Company ? 'Company' : 'Admin', Validators.required] // TODO [kr] Admin, Freelacer, Company
    })
  }
  public login() {
    const request: LoginRequest = {
      email: this.form.get('email')?.value,
      password: this.form.get('password')?.value,
    };
    AuthService.postApiAuthLogin({ requestBody: request }).then(
      (response: { token?: string }) => {
        if (response.token) {
          localStorage.setItem('token', response.token);
          if (this.role === USER_ROLES.Company) {
            this.router.navigateByUrl('company/job-list');
          } else {
            this.router.navigateByUrl('admin/list');
          }
        }
      }
    );
  }
}
