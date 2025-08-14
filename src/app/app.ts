import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Firstcomp } from './firstcomp/firstcomp';
import { Thirdcomp } from './thirdcomp/thirdcomp';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Firstcomp,Thirdcomp],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('firstproject');
}
