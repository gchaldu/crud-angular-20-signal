import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserPage } from "./page/user-page/user-page";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('clase-reactive');
}
