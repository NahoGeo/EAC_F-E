// Angular Modules
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from '../app-routing.module';
// Components Imports
import { DashboardNavbarComponent } from './dashboard-navbar/dashboard-navbar.component'
import { SignFormComponent } from './sign-form/sign-form.component';
import { NavbarComponent } from './navbar/navbar.component';
import { DialogComponent } from './dialog/dialog.component';
import { SpinerComponent } from './spiner/spiner.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { TableComponent } from './table/table.component';
import { IconsModule } from '../icons/icons.module';
// Material Design Modules
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button'
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatGridListModule } from "@angular/material/grid-list";
import { MatStepperModule } from '@angular/material/stepper';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { FooterComponent } from './footer/footer.component'




@NgModule({
  declarations: [
    SignFormComponent,
    NavbarComponent,
    DashboardNavbarComponent,
    DialogComponent,
    SpinerComponent,
    TableComponent,
    ProductCardComponent,
    FooterComponent
  ],
  exports: [
    SignFormComponent,
    NavbarComponent,
    DashboardNavbarComponent,
    SpinerComponent,
    TableComponent,
    ProductCardComponent,
    FooterComponent
  ],
  imports: [
    AppRoutingModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IconsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
    MatSidenavModule,
    MatListModule,
    MatTooltipModule,
    MatGridListModule,
    MatStepperModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatCardModule
  ]
})
export class ComponentsModule { }
