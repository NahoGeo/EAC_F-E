import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LocalStorageService } from 'src/app/services/local-storage.service';

@Component({
  selector: 'app-dashboard-navbar',
  templateUrl: './dashboard-navbar.component.html',
  styleUrls: ['./dashboard-navbar.component.scss']
})
export class DashboardNavbarComponent {

  constructor(
    private translate: TranslateService,
    private storageSvc: LocalStorageService
  ){
    this.setLenguage()
  }

  setLenguage() {
    this.translate.setDefaultLang('en')
    let selectedLeng: string = this.storageSvc.getItem('lang')
    if(!selectedLeng){
      this.translate.use(this.translate.getBrowserLang()!)
    }else{
      this.translate.use(selectedLeng)
    }
  }

}
