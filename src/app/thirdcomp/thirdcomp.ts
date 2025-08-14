import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-thirdcomp',
  imports: [FormsModule,CommonModule],
  templateUrl: './thirdcomp.html',
  styleUrl: './thirdcomp.scss'
})
export class Thirdcomp {

  text:any;
  textcol:any;
  num:any;
  fun(t:any){
    this.textcol=t;
  }
  
  arrobj=[
    {id:1,name:"Meet",salary:5000},
    {id:2,name:"Aftab",salary:5000},
    {id:3,name:"Nausha",salary:5000}
  ]

}
