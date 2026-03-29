import { Component, signal } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { Category } from '../../Interfaces/Catergory';
import { ListItem } from "../../shared/list-item/list-item";

@Component({
  selector: 'app-categories',
  imports: [ListItem],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  constructor(private service : ExpenseService){}
  categories = signal<Category[]>([]);

  ngOnInit(){
    this.service.getCategories().subscribe({
      next: (data) =>{
        this.categories.set(data);
      }
    })
  }
  onAdd(){}
  onDelete(id:number){
    this.service.deleteCategory(id).subscribe({
      next : (() =>{
        this.categories.set(this.categories().filter(x=> +x.id !== +id))
      })
    })
  }
}
