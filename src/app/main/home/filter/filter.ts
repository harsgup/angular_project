import { Component, Input, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter',
  imports: [FormsModule],
  templateUrl: './filter.html',
  styleUrl: './filter.css',
})
export class Filter {
  @Input()
  all: number = 0;
  @Input()
  liked: number = 0;
  @Input()
  disliked: number = 0;

  selectedFilterChanged: EventEmitter<string> = new EventEmitter<string>();
  @Output()
  selectedFilterRadioButton: string = 'all';

  filterChanged() {
    console.log(this.selectedFilterRadioButton)
    this.selectedFilterChanged.emit(this.selectedFilterRadioButton);
  }

}
