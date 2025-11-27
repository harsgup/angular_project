import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  searchText: string = "";
  performSearch(event: Event) {
    event.preventDefault();
    // alert("The code is running! Text is: " + this.searchText);
    console.log("Searching for: ", this.searchText);
  }
}
