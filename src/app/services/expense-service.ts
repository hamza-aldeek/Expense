  import { Injectable } from '@angular/core';
  import { Observable } from 'rxjs';
  import { Year } from '../Interfaces/Year';
import { HttpClient } from '@angular/common/http';
import { Month } from '../Interfaces/Month';
import { Category } from '../Interfaces/Catergory';
import { Expense } from '../Interfaces/Expens';

  @Injectable({
    providedIn: 'root',
  })
  export class ExpenseService {



    constructor(private http : HttpClient){}
    private apiUrl = 'http://localhost:3000/'
  getYears():Observable<Year[]>{
    return this.http.get<Year[]>(this.apiUrl + 'years');
  }
  getMonths():Observable<Month[]>{
    return this.http.get<Month[]>(this.apiUrl + 'months');
  }
  getCategories():Observable<Category[]>{
    return this.http.get<Category[]>(this.apiUrl + 'categories');
  } 
  getExpenses():Observable<Expense[]>{
    return this.http.get<Expense[]>(this.apiUrl + 'expenses');
  }
  getExpensesByMonth(monthId : number):Observable<Expense[]>{
    return this.http.get<Expense[]>(`${this.apiUrl}expenses?monthId=${monthId}`);
  }
  addExpense(expense: Expense): Observable<Expense> {
     return this.http.post<Expense>(this.apiUrl+'expenses',expense);
  }
  
  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl+'expenses/'+id);
    // DELETE to /expenses/id
  }

  deleteMonth(id : number) : Observable<void>{
   return this.http.delete<void>(this.apiUrl + 'expenses/' + id);
  }
  
  deleteYear(id : number) : Observable<void>{
    return this.http.delete<void>(this.apiUrl + 'years/' + id );
  }
  deleteCategory(id : number) : Observable<void>{
    return this.http.delete<void>(this.apiUrl + 'categories/' + id );
  }
  // Helpers

  getYearByMonth(month : Month , Years : Year[]) : Year | undefined{
    return Years.find(x=> +x.id === +month.yearId);  
  }
  getMonthsByYear (yearId : number , months : Month[]):Month[] {
    return months.filter(x=>x.yearId === yearId);
  }
  getMonthLabel(month: Month, years: Year[]): string {
    const year = this.getYearByMonth(month, years);
    return `${month.dsc} ${year?.dsc}`;
  }
  getCategoryLabel (catId : number , categories : Category[]) : string {
    console.log('categories received:', categories); // ← is it empty?
    console.log('looking for catId:', catId);
    console.log('category ids:', categories.map(x => x.id)); // ← add this

    const current =  categories.find(x=> +x.id === +catId);
    if(current){
      return current.dsc  
    }
    return 'category not found'
  }
  getCategoryColor(catid : number , categories : Category[]){
    const current = categories.find(x=> +x.id === +catid);
    return current?.color ?? "#ccc"

  }

}
