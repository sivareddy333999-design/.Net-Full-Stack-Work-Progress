import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { hospitalName } from '../../data/hospital-data';
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  name = hospitalName;
  open = false;
}
