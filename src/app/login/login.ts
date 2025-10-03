import { CommonModule, NgIf } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionStorageService } from '../session-storage-service';
import { CookieService } from 'ngx-cookie-service';


@Component({
  selector: 'app-login',
  standalone: true,         
  imports: [ReactiveFormsModule,CommonModule, NgIf,HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  providers: [CookieService]
})
export class Login implements OnInit  {
   loginForm!: FormGroup;
  constructor(private http: HttpClient,private router: Router,  private storage: SessionStorageService,
    private cookieService : CookieService
  ) {}  


  ngOnInit(): void {
    // Create the FormGroup with FormControls
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Form Submitted', this.loginForm.value);
      const headers = new HttpHeaders({
      'x-api-key': 'reqres-free-v1'
      });
      const reqdata = this.loginForm.value
      this.http.post('https://reqres.in/api/login', reqdata,{ headers }).subscribe({
        next: (res) => {
          console.log('Login Success', res);
          const resp : any = res
          this.cookieService.set('authToken', resp.token);
          this.cookieService.set('email', reqdata.email);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error('Login Failed', err);
        },
        // complete : () => {
        //    this.router.navigate(['/dashboard']);
        // }


      });
      this.storage.set('userEmail', reqdata.email); // save email
      this.router.navigate(['/dashboard']);

    } else {
      console.log('Form Invalid');
      this.loginForm.markAllAsTouched(); // Mark fields as touched to show validation
    }
  }
}
