import { Component, signal } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { Month } from '../../Interfaces/Month';
import { ListItem } from "../../shared/list-item/list-item";

@Component({
  selector: 'app-months',
  imports: [ListItem],
  templateUrl: './months.html',
  styleUrl: './months.css',
})
export class Months {

  constructor(private service : ExpenseService){}

  months = signal<Month[]>([]);
  ngOnInit(){
    this.service.getMonths().subscribe({
      next : (data)=>{
        this.months.set(data);
      }
    })
  }
  AddMonth(){

  }
  DeleteMonth(id : number){
    this.service.deleteMonth(id).subscribe({
      next : (() =>{
        this.months.set(this.months().filter(x=> +x.id !== +id))
      })
    })
  }
}
