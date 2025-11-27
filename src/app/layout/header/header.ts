import { CommonModule, NgFor, NgIf, NgClass } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  navLinks = ["Home", "Benefits", "Download", "Explore Map", "Developers", "FAQs", "Contact"];
  
  menuOpen = false

  toggleMobileMenu(){
    this.menuOpen = !this.menuOpen;
  }
  

}
