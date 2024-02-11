import { Component, OnInit, TemplateRef } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DialogComponent } from 'src/app/components/dialog/dialog.component';
import { Dialog } from 'src/app/interfaces/dialog';
import { User } from 'src/app/interfaces/user';
import { UserType } from 'src/app/interfaces/user-type';
import { ApiService } from 'src/app/services/api.service';
import { DialogService } from 'src/app/services/dialog.service';
import { LocalStorageService } from 'src/app/services/local-storage.service';
import { SingUpService } from 'src/app/services/sign/sing-up.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent implements OnInit {

  waitting: boolean = false

  user: User = {
    name: '',
    lastname: '',
    email: '',
    password: ''
  }

  roles!: Array<any>

  accountType!: UserType | string

  confirmPassword: any

  matDialogRef!: MatDialogRef<DialogComponent>

  constructor(
    private dialogSvc: DialogService,
    private signUpSvc: SingUpService,
    private snackBarSvc: SnackBarService,
    private route: ActivatedRoute,
    private router: Router,
    private apiSvc: ApiService,
    private storage: LocalStorageService
  ) { }

  ngOnInit(): void {
    let paramsObserver = {
      next: (res: ParamMap) => {
        this.accountType = res.get('account-type')!
      },
      error: (err: any) => {
        console.error('error recibido del servidor', err)
        this.snackBarSvc.showSnackBar(err.error.message, 'cerrar', 'error')
      }
    }
    this.route.paramMap.subscribe(paramsObserver);

    if (this.accountType === 'user') {
      let userStored = this.storage.getItem('user')
      let observer = {
        next: (res: any) => {
          if (res.error) {
            this.snackBarSvc.showSnackBar(res.message, 'Cerrar', 'error')
          } else {
            this.roles = res.data
            if (userStored && userStored.role.role === 'superuser') {
              this.roles = this.roles.filter(userRole => { return userRole.role !== 'admin' })
            }
            if (userStored && userStored.role.role === 'user') {
              this.roles = this.roles.filter(userRole => { return userRole.role !== 'admin' && userRole.role !== 'superuser' })
            }
          }
        },
        error: (err: any) => {
          console.error('error recibido del servidor', err)
          this.snackBarSvc.showSnackBar('Error en el servidor', 'Cerrar', 'error')
        }
      }
      this.apiSvc.getRoles().subscribe(observer)
    }
  }

  checkInputs(e: Array<any>, templates?: Array<TemplateRef<any>>) {
    this.user = e[0]
    this.confirmPassword = e[1]
    //let errorPass = templates[0]
    //let allGood = templates[1]

    if (this.user.password !== this.confirmPassword) {
      /* let data: Dialog = {
        template: errorPass
      }
      this.matDialogRef = this.dialogSvc.dialog(data) */
      this.snackBarSvc.showSnackBar('Contraseñas no coinciden', 'Cerrar', 'error')
    } else {
      this.waitting = true
      let observer = {
        next: (res: any) => {
          if (res.error) {
            this.snackBarSvc.showSnackBar(res.message, 'Cerrar', 'error')
          } else {
            this.snackBarSvc.showSnackBar(res.message, 'Cerrar', 'success')
            if (this.accountType === 'user') {
              this.router.navigate(['users-config'])
            } else {
              this.router.navigate(['home'])
            }
          }
          this.waitting = false
          /* let data: Dialog = {
            template: allGood
          }
          this.matDialogRef = this.dialogSvc.dialog(data) */
        },
        error: (err: any) => {
          console.error('error recibido del servidor', err)
          this.snackBarSvc.showSnackBar('Error en el servidor', 'Cerrar', 'error')
          this.waitting = false
        }
      }
      this.signUpSvc.signUp(this.user, this.accountType!).subscribe(observer)
    }
  }

  closeDialog() {
    //this.matDialogRef.close()
  }
}
