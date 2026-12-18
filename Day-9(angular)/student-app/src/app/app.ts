import { Component } from '@angular/core';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Home } from './home/home';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

}