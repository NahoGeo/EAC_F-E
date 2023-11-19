import { Injectable } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DialogComponent } from '../components/dialog/dialog.component';
import { Dialog } from '../interfaces/dialog';

@Injectable({
  providedIn: 'root'
})
export class DialogService {

  constructor(private matDialog: MatDialog) { }

  dialog(data: Dialog) {
    let dialogConfig: MatDialogConfig = {
      data,
      hasBackdrop: false,
      minHeight: '40vh',
      minWidth: '50vw'
    }
    return this.matDialog.open(DialogComponent, dialogConfig)
  }
}
