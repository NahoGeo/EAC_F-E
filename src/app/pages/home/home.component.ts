import { Component, OnDestroy, OnInit, ViewChild, ElementRef, Renderer2 } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Carousel } from 'src/app/interfaces/carousel';
import { Product } from 'src/app/interfaces/product';
import { Response } from 'src/app/interfaces/response';
import { WebConfig } from 'src/app/interfaces/web-config';
import { CarouselService } from 'src/app/services/carousel.service';
import { LocalStorageService } from 'src/app/services/local-storage.service';
import { ProductService } from 'src/app/services/product.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { WebConfigService } from 'src/app/services/web-config.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('textElement') textElement: ElementRef | undefined;

  slideIndex: number = 0;
  intervalId: any
  carouselImgs: Array<Carousel> = []
  interval = 5000

  textColor = ''

  showTopProd: WebConfig = {
    showTopProducts: false
  }

  topProducts: Array<Product> = []


  constructor(
    private translate: TranslateService,
    private storageSvc: LocalStorageService,
    private carouselsSvc: CarouselService,
    private productsSvc: ProductService,
    private configSvc: WebConfigService,
    private snackSvc: SnackBarService,
    private renderer: Renderer2
  ) {
    this.setLenguage()
  }

  ngOnInit(): void {
    this.getCarouselImgs()
    this.showTopProducts()
  }

  setLenguage(lang?: string) {
    this.translate.setDefaultLang('en')
    if (!lang) {
      let selectedLeng: string = this.storageSvc.getItem('lang')
      if(!selectedLeng){
        this.translate.use(this.translate.getBrowserLang()!)
      }else{
        this.translate.use(selectedLeng)
      }
    } else {
      this.translate.use(lang)
    }
  }

  getCarouselImgs() {
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.carouselImgs = res.data
          this.showSlide(this.slideIndex);
          this.startImageSlider()
        }
      }, error: (err: any) => {
        console.error(err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
      }
    }
    this.carouselsSvc.getCarousels().subscribe(observer)
  }

  showTopProducts() {
    let configObserver = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.showTopProd = res.data
          if (this.showTopProd) {
            this.getTopProducts()
          }
        }
      }, error: (err: any) => {
        console.error(err)
      }
    }
    this.configSvc.getTopProductsConfig().subscribe(configObserver)
  }

  getTopProducts() {
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.topProducts = res.data
        }
      }, error: (err: any) => {
        console.error(err)
      }
    }
    this.productsSvc.getProducts().subscribe(observer)
  }

  ngOnDestroy(): void {
    this.stopImageSlider()
  }

  /* carousel control functions */

  // Next/previous controls
  plusSlides(n: number) {
    this.showSlide(this.slideIndex += n);
  }

  // Thumbnail image controls
  currentSlide(n: number) {
    this.showSlide(this.slideIndex = n);
  }

  showSlide(n: number) {
    if (n > this.carouselImgs.length - 1) { this.slideIndex = 0 }
    if (n < 0) { this.slideIndex = this.carouselImgs.length - 1 }
  }

  startImageSlider() {
    this.intervalId = setInterval(() => {
      this.plusSlides(1);
    }, this.interval);
  }

  /* pauseImageSlider() {
    setTimeout(() => {
      this.startImageSlider();
    }, 5000);
  } */

  stopImageSlider() {
    clearInterval(this.intervalId);
  }
}