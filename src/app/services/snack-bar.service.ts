import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';
declare type SnackType = 'success' | 'error'

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private snackBar: MatSnackBar) { }

  showSnackBar(message: string, action: string, type: SnackType) {
    let snackBarConfig: MatSnackBarConfig = {}

    switch (type) {
      case 'success':
          snackBarConfig = {
            duration: 10000,
            panelClass: 'snack-success',
            verticalPosition: 'top'
          }
        break;
      case 'error':
        snackBarConfig = {
          duration: 10000,
          panelClass: 'snack-error',
          verticalPosition: 'top'
        }
        break
      default:
        break;
    }

    let snackBarRef = this.snackBar.open(message, action, snackBarConfig)

    let observer = {
      next: (res: any) => snackBarRef.dismiss(),
      error: (err: any) => console.error(err)
    }

    snackBarRef.onAction().subscribe(observer)
  }
}
