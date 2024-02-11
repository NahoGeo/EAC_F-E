import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Product } from 'src/app/interfaces/product';
import { Response } from 'src/app/interfaces/response';
import { ApiService } from 'src/app/services/api.service';
import { LocalStorageService } from 'src/app/services/local-storage.service';
import { ProductService } from 'src/app/services/product.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-products-config',
  templateUrl: './products-config.component.html',
  styleUrls: ['./products-config.component.scss']
})
export class ProductsConfigComponent {

  waiting: boolean = false

  productImgs: Array<Product> = []
  selectedFile!: any
  edit: boolean = false
  createNew: boolean = false
  selectionDisable: boolean = false
  imgSelected: boolean = false

  productToEdit: Product = {
    _id: '',
    imgUrl: '',
    imgName: '',
    title: '',
    description: '',
    createdAt: '',
    updatedAt: '',
    __v: ''
  }

  productForm = this.fb.group({
    _id: [this.productToEdit._id],
    imgUrl: [this.productToEdit.imgUrl],
    imgName: [this.productToEdit.imgName],
    title: [this.productToEdit.title, [Validators.required, Validators.minLength(2)]],
    description: [this.productToEdit.description, [Validators.required, Validators.minLength(5), Validators.maxLength(255)]],
    createdAt: [this.productToEdit.createdAt],
    updatedAt: [this.productToEdit.updatedAt],
    __v: [this.productToEdit.__v]
  })

  constructor(
    private prodSvc: ProductService,
    private apiCtrl: ApiService,
    private fb: FormBuilder,
    private snackSvc: SnackBarService,
    private storage: LocalStorageService
  ) { }

  ngOnInit() {
    this.getProducts()
  }

  getProducts() {
    this.waiting = true
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.productImgs = res.data
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error(err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }
    this.prodSvc.getProducts().subscribe(observer)
  }

  setValues(_id: string) {
    this.waiting = true
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.productToEdit = res.data
          this.productForm.setValue(JSON.parse(JSON.stringify(this.productToEdit)))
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
    this.prodSvc.getProduct(_id).subscribe(observer)
    /* for (let productImg of this.productImgs) {
      if (productImg._id === _id) {
        this.productToEdit = productImg
      }
    } */
  }

  restartValues() {
    this.edit = false
    this.createNew = false
    this.imgSelected = false
    this.productToEdit._id = ''
    this.productToEdit.imgUrl = ''
    this.productToEdit.imgName = ''
    this.productToEdit.title = ''
    this.productToEdit.description = ''
    this.productForm.reset()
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
      this.productToEdit.imgUrl = reader.result
    })

    reader.readAsDataURL(file)
  }

  saveProduct() {
    this.waiting = true
    let body = new FormData()
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          console.error(res.data)
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'success')
          this.restartValues()
          this.getProducts()
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error('respuesta negativa al salvar imagen: ', err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }

    if (this.productToEdit._id && !this.imgSelected) {
      this.productToEdit._id = this.productForm.controls._id.value!
      this.productToEdit.imgUrl = this.productForm.controls.imgUrl.value!
      this.productToEdit.imgName = this.productForm.controls.imgName.value!
      this.productToEdit.title = this.productForm.controls.title.value!
      this.productToEdit.description = this.productForm.controls.description.value!
      this.prodSvc.editProduct(this.productToEdit._id, this.productToEdit).subscribe(observer)

    } else if (this.productToEdit._id && this.imgSelected) {
      body.append('file', this.selectedFile.fileRaw, this.selectedFile.name)
      body.append('title', this.productForm.controls.title.value!)
      body.append('description', this.productForm.controls.description.value!)
      this.prodSvc.editProductWithImg(this.productToEdit._id, body).subscribe(observer)

    } else {
      body.append('file', this.selectedFile.fileRaw, this.selectedFile.name)
      body.append('title', this.productForm.controls.title.value!)
      body.append('description', this.productForm.controls.description.value!)
      this.prodSvc.saveProduct(body).subscribe(observer)
    }
  }

  deleteProduct(id: string) {
    this.waiting = true
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'error')
        } else {
          this.snackSvc.showSnackBar(res.message, 'cerrar', 'success')
          this.getProducts()
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error('respuesta negativa al salvar imagen: ', err)
        this.snackSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waiting = false
      }
    }
    this.prodSvc.deleteProduct(id).subscribe(observer)
  }

}
