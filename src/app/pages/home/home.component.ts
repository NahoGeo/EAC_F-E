import { Component, OnDestroy, OnInit, ViewChild, ElementRef, Renderer2 } from '@angular/core';
import { Carousel } from 'src/app/interfaces/carousel';
import { Response } from 'src/app/interfaces/response';
import { CarouselService } from 'src/app/services/carousel.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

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

  constructor(
    private carouselsSvc: CarouselService,
    private snackSvc: SnackBarService,
    private renderer: Renderer2
  ) { }

  ngOnInit(): void {
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.carouselImgs = res.data
        }
      }, error: (err: any) => {
        console.error(err)
      }
    }
    this.carouselsSvc.getCarousels().subscribe(observer)
    this.showSlide(this.slideIndex);
    this.startImageSlider()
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