import { Component } from '@angular/core';

@Component({
  selector: 'app-firstcomp',
  imports: [],
  templateUrl: './firstcomp.html',
  styleUrl: './firstcomp.scss'
})
export class Firstcomp {

  title="hello";
  arr=[1,2,3,4,5];
  object={
    name:"meet",
    age:24
  }
}
