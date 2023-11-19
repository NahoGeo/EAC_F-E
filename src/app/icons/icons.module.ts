import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';



@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ]
})
export class IconsModule {
  constructor(
    private _matIconRegister: MatIconRegistry,
    private _domSanitizer: DomSanitizer
  ){
    this._matIconRegister.addSvgIcon('instagram', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/instagram.svg'))
    this._matIconRegister.addSvgIcon('images', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/images-solid.svg'))
    this._matIconRegister.addSvgIcon('address-card', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/address-card-solid.svg'))
    this._matIconRegister.addSvgIcon('box-open', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/box-open-solid.svg'))
    this._matIconRegister.addSvgIcon('plus', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/plus-solid.svg'))
    this._matIconRegister.addSvgIcon('sign-in', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/sign-in-solid.svg'))
    this._matIconRegister.addSvgIcon('sign-out', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/sign-out-solid.svg'))
    this._matIconRegister.addSvgIcon('archway', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/archway-solid.svg'))
    this._matIconRegister.addSvgIcon('gauge-high', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/gauge-high-solid.svg'))
    this._matIconRegister.addSvgIcon('gear', _domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/gear-solid.svg'))
  }
}
