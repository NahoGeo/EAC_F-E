import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/interfaces/user';
import { LocalStorageService } from 'src/app/services/local-storage.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  user!: User | null

  constructor(
    private storageSvc: LocalStorageService,
    private snack: SnackBarService
  ) { }

  ngOnInit() {
    this.checkSignIn()
  }

  checkSignIn() {
    this.user = this.storageSvc.getItem('user')
  }

  signOut() {
    this.storageSvc.deleteItem('user')
    this.checkSignIn()
    this.snack.showSnackBar('Cuenta cerrada exitosamente', 'Listo', 'success')
  }
}