import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from 'src/app/interfaces/product';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() products!: Array<Product>

  @Output() getQuotation = new EventEmitter<any>()
  @Output() moreDetails = new EventEmitter<any>()

  quotation(id: string) {
    this.getQuotation.emit(id)
  }

  checkMore(id: string) {
    this.moreDetails.emit(id)
  }
}
