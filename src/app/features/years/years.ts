import { Component, signal } from '@angular/core';
import { ListItem } from "../../shared/list-item/list-item";
import { Year } from '../../Interfaces/Year';
import { ExpenseService } from '../../services/expense-service';

@Component({
  selector: 'app-years',
  imports: [ListItem],
  templateUrl: './years.html',
  styleUrl: './years.css',
})
export class Years {
  constructor(private service : ExpenseService){};
  years = signal<Year[]>([]);
  
  ngOnInit(){
    this.service.getYears().subscribe({
      next : (data) => {
        this.years.set(data);
      }
    })
  }
  AddYear(){}
  DeleteYear(id : number){
    this.service.deleteYear(id).subscribe({
      next : (() =>{
        this.years.set(this.years().filter(x=> +x.id !== +id))
      })
    })
  }
}
