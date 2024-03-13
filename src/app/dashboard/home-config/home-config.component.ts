import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Carousel } from 'src/app/interfaces/carousel';
import { Response } from 'src/app/interfaces/response';
import { WebConfig } from 'src/app/interfaces/web-config';
import { ApiService } from 'src/app/services/api.service';
import { CarouselService } from 'src/app/services/carousel.service';
import { ProductService } from 'src/app/services/product.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { WebConfigService } from 'src/app/services/web-config.service';

@Component({
  selector: 'app-home-config',
  templateUrl: './home-config.component.html',
  styleUrls: ['./home-config.component.scss']
})
export class HomeConfigComponent implements OnInit {

  waiting: boolean = false

  carouselImgs: Array<Carousel> = []
  selectedFile!: any
  edit: boolean = false
  createNew: boolean = false
  selectionDisable: boolean = false
  imgSelected: boolean = false

  webConfigs: Array<WebConfig> = []

  topProdConfig: WebConfig = {
    configName: 'topProd',
    status: false
  }

  asCarouselConfig: WebConfig = {
    configName: 'asCarousel',
    status: false
  }

  carouselToEdit: Carousel = {
    _id: '',
    imgUrl: '',
    imgName: '',
    title: '',
    description: '',
    selected: false,
    createdAt: '',
    updatedAt: '',
    __v: ''
  }

  carouselForm = this.fb.group({
    _id: [this.carouselToEdit._id],
    imgUrl: [this.carouselToEdit.imgUrl],
    imgName: [this.carouselToEdit.imgName],
    title: [this.carouselToEdit.title, [Validators.required, Validators.minLength(2)]],
    description: [this.carouselToEdit.description, [Validators.required, Validators.minLength(5), Validators.maxLength(255)]],
    selected: [this.carouselToEdit.selected],
    createdAt: [this.carouselToEdit.createdAt],
    updatedAt: [this.carouselToEdit.updatedAt],
    __v: [this.carouselToEdit.__v]
  })

  constructor(
    private carouselSvc: CarouselService,
    private configSvc: WebConfigService,
    private fb: FormBuilder,
    private snackSvc: SnackBarService
  ) { }

  ngOnInit() {
    this.getWebConfigs()
  }

  getWebConfigs() {
    let webConfigObservable = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.webConfigs = res.data
          for (let config of this.webConfigs) {
            if (config.configName === 'asCarousel') {
              this.asCarouselConfig = config
            }
            if (config.configName === 'topProd') {
              this.topProdConfig = config
            }
          }
          this.getCarousels()
        }
      },
      error: (err: any) => {
        console.error(err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }

    this.configSvc.getWebConfigs().subscribe(webConfigObservable)
  }

  getCarousels() {
    this.waiting = true
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.carouselImgs = res.data
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error(err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }
    this.carouselSvc.getCarousels('home-config').subscribe(observer)
  }

  setValues(_id: string) {
    this.waiting = true
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.carouselToEdit = res.data
          this.carouselForm.setValue(JSON.parse(JSON.stringify(this.carouselToEdit)))
          this.edit = true
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error(err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }
    this.carouselSvc.getCarousel(_id).subscribe(observer)
    /* for (let carouselImg of this.carouselImgs) {
      if (carouselImg._id === _id) {
        this.carouselToEdit = carouselImg
      }
    } */
  }

  restartCarouselValues() {
    this.edit = false
    this.createNew = false
    this.imgSelected = false
    this.carouselToEdit._id = ''
    this.carouselToEdit.imgUrl = ''
    this.carouselToEdit.imgName = ''
    this.carouselToEdit.title = ''
    this.carouselToEdit.description = ''
    this.carouselForm.reset()
  }

  selectImg(e: HTMLInputElement) {
    e.click()
  }

  setImage(e: any) {
    let [file] = e.target.files
    this.imgSelected = true
    this.selectedFile = {
      fileRaw: file,
      fileName: file.name
    }

    let reader = new FileReader()

    reader.addEventListener('load', () => {
      this.carouselToEdit.imgUrl = reader.result
    })

    reader.readAsDataURL(file)
  }

  saveCarousel() {
    this.waiting = true
    let body = new FormData()
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          console.error(res.data)
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'success')
          this.restartCarouselValues()
          this.getCarousels()
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error('respuesta negativa al salvar imagen: ', err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }

    if (this.carouselToEdit._id && !this.imgSelected) {
      this.carouselToEdit._id = this.carouselForm.controls._id.value!
      this.carouselToEdit.imgUrl = this.carouselForm.controls.imgUrl.value!
      this.carouselToEdit.imgName = this.carouselForm.controls.imgName.value!
      this.carouselToEdit.title = this.carouselForm.controls.title.value!
      this.carouselToEdit.description = this.carouselForm.controls.description.value!
      this.carouselSvc.editCarousel(this.carouselToEdit._id, this.carouselToEdit).subscribe(observer)

    } else if (this.carouselToEdit._id && this.imgSelected) {
      body.append('file', this.selectedFile.fileRaw, this.selectedFile.name)
      body.append('title', this.carouselForm.controls.title.value!)
      body.append('description', this.carouselForm.controls.description.value!)
      this.carouselSvc.editCarouselWithImg(this.carouselToEdit._id, body).subscribe(observer)

    } else {
      body.append('file', this.selectedFile.fileRaw, this.selectedFile.name)
      body.append('title', this.carouselForm.controls.title.value!)
      body.append('description', this.carouselForm.controls.description.value!)
      this.carouselSvc.saveCarousel(body).subscribe(observer)
    }
  }

  deleteCarousel(id: string) {
    this.waiting = true
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'success')
          this.getCarousels()
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error('respuesta negativa al salvar imagen: ', err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }
    this.carouselSvc.deleteCarousel(id).subscribe(observer)
  }

  carouselOrImgOption() {

  }

  selectMainImg(imgId: string) {
    this.waiting = true
    for (let img of this.carouselImgs) {
      if (img._id !== imgId) {
        img.selected = false
      }
    }

    let imgObserver = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'success')
          this.getCarousels()
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error('respuesta negativa al salvar imagen: ', err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }

    this.carouselSvc.setMainImage(this.carouselImgs).subscribe(imgObserver)
  }

  actions(fromAction: string) {
    this.waiting = true
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          switch (fromAction) {
            case 'topProd':
              this.topProdConfig = res.data
              break;

            case 'asCarousel':
              this.asCarouselConfig = res.data
              break;

            default:
              break;
          }
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error(err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }
    switch (fromAction) {
      case 'topProd':
        this.configSvc.setTopProdConfig(this.topProdConfig).subscribe(observer)
        break;

      case 'asCarousel':
        this.configSvc.setCarouselConfig(this.asCarouselConfig).subscribe(observer)
        break;

      default:
        break;
    }
  }

}
