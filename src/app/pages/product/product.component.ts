import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/interfaces/product';
import { Rating } from 'src/app/interfaces/rating';
import { Response } from 'src/app/interfaces/response';
import { ProductService } from 'src/app/services/product.service';
import { RatingService } from 'src/app/services/rating.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  waitting: boolean = false

  product: Product = {
    _id: '',
    imgUrl: '',
    imgName: '',
    title: '',
    description: '',
    createdAt: '',
    updatedAt: ''
  }

  rating: Array<Rating> = []

  constructor(
    private activatedRoute: ActivatedRoute,
    private prodSvc: ProductService,
    private ratingSvc: RatingService,
    private snackBarSvc: SnackBarService
  ) { }

  ngOnInit(): void {
    this.waitting = true
    let prodId = this.activatedRoute.snapshot.paramMap.get('prodId')
    this.getProduct(prodId!)
  }

  getProduct(prodId: string) {
    let prodObserver = {
      next: (res: Response) => {
        if (res.error) {
          this.snackBarSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.product = res.data
          this.getRating(prodId)
        }
      },
      error: (err: any) => {
        console.error(err)
        this.snackBarSvc.showSnackBar(err.error.message, 'cerrar', 'error')
      }
    }
    this.prodSvc.getProduct(prodId).subscribe(prodObserver)
  }

  getRating(prodId: string) {
    let ratingObserver = {
      next: (res: Response) => {
        if (res.error) {
          this.snackBarSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.rating = res.data
          console.log(this.rating)
        }
        this.waitting = false
      },
      error: (err: any) => {
        console.error(err)
        //this.snackBarSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waitting = false
      }
    }
    this.ratingSvc.getRating(prodId).subscribe(ratingObserver)
  }

}
