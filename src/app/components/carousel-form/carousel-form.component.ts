import { Component, Input, Output } from '@angular/core';
import { Carousel } from 'src/app/interfaces/carousel';

@Component({
  selector: 'app-carousel-form',
  templateUrl: './carousel-form.component.html',
  styleUrls: ['./carousel-form.component.scss']
})
export class CarouselFormComponent {

  @Input() carousel: Carousel = {
    _id: '',
    imgUrl: '',
    title: '',
    description: '',
    selected: false
  }

  @Output() fileTemp: any = {}

  getFile($event: any) {
    let [file] = $event.target.files
    this.fileTemp = {
      fileRaw: file,
      fileName: file.name
    }
  }
}
