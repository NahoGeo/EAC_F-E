import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { User } from 'src/app/interfaces/user';
import { LocalStorageService } from 'src/app/services/local-storage.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  @Output() setLang = new EventEmitter<any>()

  user!: User | null

  constructor(
    private translate: TranslateService,
    private storageSvc: LocalStorageService,
    private snack: SnackBarService
  ) {
    this.setLanguage()
  }

  ngOnInit() {
    this.checkSignIn()
  }

  setLanguage(lang?: string) {
    this.translate.setDefaultLang('en')
    if (!lang) {
      let selectedLeng: string = this.storageSvc.getItem('lang')
      if (!selectedLeng) {
        this.translate.use(this.translate.getBrowserLang()!)
      } else {
        this.translate.use(selectedLeng)
      }
    } else {
      this.translate.use(lang)
    }
  }

  setNewLang(lang: string) {
    this.storageSvc.save('lang', lang)
    this.setLang.emit(lang)
    this.setLanguage(lang)
  }

  languagesList = [
    {
      abbrev: "en",
      link: "navbar.lang-menu.en"
    },
    {
      abbrev: "es",
      link: "navbar.lang-menu.es"
    },
    {
      abbrev: "ja",
      link: "navbar.lang-menu.ja"
    },
    {
      abbrev: "it",
      link: "navbar.lang-menu.it"
    },
    {
      abbrev: "fr",
      link: "navbar.lang-menu.fr"
    },
    {
      abbrev: "pt",
      link: "navbar.lang-menu.pt"
    },
    {
      abbrev: "de",
      link: "navbar.lang-menu.de"
    }
  ]

  checkSignIn() {
    this.user = this.storageSvc.getItem('user')
  }

  signOut() {
    this.storageSvc.deleteItem('user')
    this.checkSignIn()
    this.snack.showSnackBar('Cuenta cerrada exitosamente', 'Listo', 'success')
  }
}