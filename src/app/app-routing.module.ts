import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SignInComponent } from './pages/sign-in/sign-in.component';
import { SignUpComponent } from './pages/sign-up/sign-up.component';
import { ProductsComponent } from './pages/products/products.component';
import { GaleryComponent } from './pages/galery/galery.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { DashboardComponent } from './dashboard/dashboard/dashboard.component';
import { SelectAccountComponent } from './pages/select-account/select-account.component';
import { HomeConfigComponent } from './dashboard/home-config/home-config.component';
import { UsersConfigComponent } from './dashboard/users-config/users-config.component';
import { ProductsConfigComponent } from './dashboard/products-config/products-config.component';
import { AccountComponent } from './pages/account/account.component';
import { ProductComponent } from './pages/product/product.component';

const routes: Routes = [
  //Pages Routes
  {
    path:'home',
    component: HomeComponent
  },
  {
    path: 'products',
    component: ProductsComponent
  },
  {
    path: 'product/:prodId',
    component:ProductComponent
  },
  {
    path: 'galery',
    component: GaleryComponent
  },
  {
    path: 'about',
    component: AboutComponent
  },
  {
    path: 'contact',
    component: ContactComponent
  },
  {
    path: 'select-account',
    component: SelectAccountComponent
  },
  {
    path:'sign-in',
    component: SignInComponent
  },
  {
    path:'sign-up/:account-type',
    component: SignUpComponent
  },
  {
    path: 'account',
    component: AccountComponent
  },
  //Dashboard Routes
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'home-config',
    component: HomeConfigComponent
  },
  {
    path: 'users-config',
    component: UsersConfigComponent
  },
  {
    path: 'products-config',
    component: ProductsConfigComponent
  },
  //Config Routes Path
  {
    path:'**',
    redirectTo: 'home',
    //pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
