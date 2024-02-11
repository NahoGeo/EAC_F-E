import { Component, TemplateRef } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DialogComponent } from 'src/app/components/dialog/dialog.component';
import { Dialog } from 'src/app/interfaces/dialog';
import { Response } from 'src/app/interfaces/response';
import { User } from 'src/app/interfaces/user';
import { DialogService } from 'src/app/services/dialog.service';
import { LocalStorageService } from 'src/app/services/local-storage.service';
import { SingInService } from 'src/app/services/sign/sing-in.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss']
})
export class SignInComponent {

  waitting: boolean = false

  user: User = {
    email: '',
    password: ''
  }

  //matDialogRef!: MatDialogRef<DialogComponent>

  constructor(
    private dialogSvc: DialogService,
    private router: Router,
    private snackBarSvc: SnackBarService,
    private signSvc: SingInService,
    private storageSvc: LocalStorageService
  ) { }

  signIn(e: any) {
    this.waitting = true
    this.user = e.user
    let userType = e.accountTypeSelected
    let observer = {
      next: (res: Response) => {
        if(res.error){
          console.error(res.data)
          this.snackBarSvc.showSnackBar(res.message, 'cerrar', 'error')
        }else{
          this.storageSvc.save('user', res.data)
          this.snackBarSvc.showSnackBar(res.message, 'cerrar', 'success')
          this.router.navigate(['home'])
        }
        this.waitting = false
      },
      error: (err: any) => {
        console.error('error en respuesta del server: ', err)
        this.snackBarSvc.showSnackBar(err.error.message, 'cerrar', 'error')
        this.waitting = false
      }
    }
    this.signSvc.signIn(this.user, userType).subscribe(observer)
    /* switch (userType) {
      case 'customer':
        this.signSvc.signIn(this.user, 'customer').subscribe(observer)
        break;

      case 'client':
        this.signSvc.signIn(this.user, 'client').subscribe(observer)
        break;

      default:
        this.signSvc.signIn(this.user, 'user').subscribe(observer)
        break;
    } */
  }

  /* openDialog(e: User, template: TemplateRef<any>) {
    this.user = e
    let dialogData: Dialog = {
      //title: 'Datos Recibidos',
      //content: `<p>Correo: ${e.email}</p><p>Contraseña: <b>Secreta</b></p>`
      template
    }
    this.matDialogRef = this.dialogSvc.dialog(dialogData)

    let observer = {
      next: (res: any) => {
        console.log('respuesta del dialog', res)
      },
      error: (err: any) => {
        console.error('error en respuesta del dialog: ', err)
      }
    }
    this.matDialogRef.afterClosed().subscribe(observer)
  }

  closeDialog() {
    this.matDialogRef.close()
    this.router.navigate(['home'])
  } */
}
