import { Component, OnDestroy, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { FormBuilder, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { Loader } from "@googlemaps/js-api-loader"

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit, OnDestroy {

  contactForm = this.fb.group({
    name: [''],
    email: [''],
    message: ['']
  })

  destroyed = new Subject<void>()
  isMobile: boolean = false
  colSize: number = 2

  loader = new Loader({
    apiKey: "AIzaSyA6AGeOzIR1c4Td2XutNVW186AwEeHPq60",
    version: "weekly"
  });

  //map!: google.maps.Map

  constructor(
    private fb: FormBuilder,
    private bpo: BreakpointObserver
  ) { }

  ngOnInit() {
    let bpObserver = {
      next: (res: any) => {
        this.isMobile = res.matches
        if (this.isMobile) {
          this.colSize = 1
        } else {
          this.colSize = 2
        }
      },
      error: (err: any) => {
        console.log(err)
      }
    }
    this.bpo.observe([Breakpoints.HandsetPortrait]).pipe(takeUntil(this.destroyed)).subscribe(bpObserver)
  }

  ngOnDestroy() {
    this.destroyed.next();
    this.destroyed.complete();
  }

  /* getMap() {
    this.loader.load()
    .then(async () => {
      let { Map } = await google.maps.importLibrary("maps") as google.maps.MapsLibrary;
      this.map = new Map(document.getElementById("map") as HTMLElement, {
        center: { lat: -34.397, lng: 150.644 },
        zoom: 8,
      });
    });
  } */

  sendContactForm() {

  }

}
