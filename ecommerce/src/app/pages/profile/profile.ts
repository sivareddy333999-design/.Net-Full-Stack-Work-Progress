import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink ,Router} from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [RouterOutlet,RouterLink], // Add RouterOutlet here (and RouterLink if you use it in profile.html)
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
 route = inject(Router)
  logout(){
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    this.route.navigate(['/login'])
  }
}