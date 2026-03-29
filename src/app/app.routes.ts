import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Months } from './features/months/months';
import { Categories } from './features/categories/categories';
import { Reports } from './features/reports/reports';
import { Years } from './features/years/years';

export const routes: Routes = [
    {path:'home' , component:Home },
    {path:'months' , component:Months },
    {path:'categories' , component:Categories  },
    {path:'reports' , component:Reports  },
    {path:'years' , component:Years},
    { path: '', redirectTo: 'home', pathMatch: 'full' }
    
];
