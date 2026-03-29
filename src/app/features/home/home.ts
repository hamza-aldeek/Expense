import { Component, computed, signal } from '@angular/core';
import { Year } from '../../Interfaces/Year';
import { Month } from '../../Interfaces/Month';
import { Category } from '../../Interfaces/Catergory';
import { Expense } from '../../Interfaces/Expens';
import { ExpenseService } from '../../services/expense-service';
import { forkJoin } from 'rxjs';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [JsonPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  years = signal<Year[]>([]);
  months = signal<Month[]>([]);
  categories = signal<Category[]>([]);
  expenses = signal<Expense[]>([]);
  selectedMonth = signal<Month | null>(null);
  total = computed(() =>
    this.expenses().reduce((sum, e) => sum + e.amount, 0).toFixed(2)
  );
  constructor(public service : ExpenseService){};
   currentMonthName = new Date().toLocaleString('default', { month: 'long' });

    ngOnInit(){
     
      forkJoin({
        years : this.service.getYears(),
        months : this.service.getMonths(),
        categories:this.service.getCategories()
      }).subscribe({
        next: (data) =>{
           
        
          this.years.set(data.years);
          this.months.set(data.months);
          this.categories.set(data.categories)
          
          const current = data.months.find(x => x.dsc === this.currentMonthName);
          this.selectedMonth.set(current ?? null );
          
          
          if(current){

            this.service.getExpensesByMonth(current.id).subscribe({
              next: (data) =>{
                this.expenses.set(data);
              }
            })
          }
        },
        error : (err) => console.log('Error in Fork :'+err)
      })


    }
    
    onMonthChange(event: Event){
      const id = Number((event.target as HTMLSelectElement).value);
       const month = this.months().find(m => +m.id === +id);
      
      if (month) {
        console.log('Month Found '+ month.dsc)
        this.selectedMonth.set(month);
        this.service.getExpensesByMonth(month.id).subscribe({
          next: (data) => this.expenses.set(data)
        });
      }
    }

    Delete(expenseId:number):void{
       this.service.deleteExpense(expenseId).subscribe({
        next : (()=>{
            this.expenses.set(this.expenses().filter(x=>+x.id !== +expenseId));
        })
      });
    }


}
