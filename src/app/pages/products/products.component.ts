import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/interfaces/product';
import { Response } from 'src/app/interfaces/response';
import { ProductService } from 'src/app/services/product.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {

  products!: Array<Product>

  constructor(
    private prodSvc: ProductService,
    private snackBarSvc: SnackBarService
  ) {}

  ngOnInit(): void {
    this.getProducts()
  }

  getProducts() {
    let prodObserver = {
      next: (res: Response) => {
        if (res.error) {
          this.snackBarSvc.showSnackBar(res.message, 'cerrar', 'error')
        }else{
          this.products = res.data
        }
      },
      error: (err: any) => {
        console.error(err)
        this.snackBarSvc.showSnackBar(err.error.message, 'cerrar', 'error')
      }
    }
    this.prodSvc.getProducts().subscribe(prodObserver)
  }
}
