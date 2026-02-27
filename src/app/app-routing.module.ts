import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashbordComponent } from './dashbord/dashbord.component';
import { ProductComponent } from './product/product.component';
import { ProductsComponent } from './products/products.component';
import { ProductsEditComponent } from './products-edit/products-edit.component';
import { AuthGuard } from './auth.guard';
import { LoginComponent } from './login/login.component';
import { Userrole1Guard } from './userrole1.guard';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { UsersolveService } from './usersolve.service';
import { CandyGuard } from './candy.guard';

const routes: Routes = [
  {
    path:'', component:LoginComponent
  },
  {
    path:'home', component:DashbordComponent
  },
  {
    path:'product', component:ProductComponent,
    canActivateChild:[AuthGuard],
    canActivate:[Userrole1Guard],
    data:{
      userrole:'admin'
    },
    children:[
      {
        path:':id', component:ProductsComponent,
        resolve:{
          product:UsersolveService
        }
      },
      {
        path:':id/edit', component:ProductsEditComponent,
        canDeactivate:[CandyGuard]
      
      }
    ]
  },
  {
    path:'pagenot', component:PageNotFoundComponent,
    data:{
      msg:'Something Went Wrong Pls Enter Valid Path'
    }
  },
  {
    path:'**', redirectTo:'pagenot', pathMatch:'full'
  }
  // {
  //   path:'product/:id', component:ProductsComponent
  // },
  // {
  //   path:'product/:id/edit', component:ProductsEditComponent
  // }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
