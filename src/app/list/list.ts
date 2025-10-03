import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-list',
  imports: [HttpClientModule,CommonModule, MatTableModule, MatButtonModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List  implements OnInit  {
  listData: any=[];
  displayedColumns = ['id', 'name', 'dob', 'Address'];

    constructor(private http: HttpClient,private cd: ChangeDetectorRef) {}  


   ngOnInit(): void {
    this.getList();
  }

  getList(){
    this.http.get('https://68de81f7d7b591b4b78fc903.mockapi.io/api/items').subscribe({
        next: (res) => {
          console.log('Login Success', res);
          this.listData = res;
          this.cd.detectChanges(); 
        },
        error: (err) => {
          console.error('Login Failed', err);
        },
        // complete : () => {
        //    this.router.navigate(['/dashboard']);
        // }


      });
  }

}
