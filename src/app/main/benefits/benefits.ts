import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './benefits.html',
  styleUrl: './benefits.css',
})
export class Benefits {
  searchText: string = "";
  performSearch() {
    alert("The code is running! Text is: " + this.searchText);
    console.log("Searching for: ", this.searchText);
  }
  

}
