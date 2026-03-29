import { Component, input, output } from '@angular/core';
import { ListItemInterface } from '../../Interfaces/ListItem';

@Component({
  selector: 'app-list-item',
  imports: [],
  templateUrl: './list-item.html',
  styleUrl: './list-item.css',
})
export class ListItem {
  title = input.required<string>();
  items = input.required<ListItemInterface[]>();

  onAdd = output<void>();
  onDelete = output<number>();
}
