import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SessionStorageService } from '../session-storage-service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  userEmail: string = '';
  userName!: string;

  constructor(private router: Router, private storage: SessionStorageService, private cookieService : CookieService) {}

  ngOnInit(): void {
    this.userEmail = this.storage.get('userEmail') || 'Guest';
    this.userName = this.cookieService.get('email') || '';
  }

  goToList() {
    this.router.navigate(['/list']);
  }

  logout() {
    this.storage.clear();
    this.cookieService.deleteAll('/');
    this.router.navigate(['/login']);
  }
}
