import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Client } from 'src/app/interfaces/client';
import { Customer } from 'src/app/interfaces/customer';
import { User } from 'src/app/interfaces/user';
import { ValidatorsService } from 'src/app/services/validators.service';

@Component({
  selector: 'app-sign-form',
  templateUrl: './sign-form.component.html',
  styleUrls: ['./sign-form.component.scss']
})
export class SignFormComponent implements OnInit {

  @Input() accountType!: string | undefined | null
  @Input() roles!: Array<any>
  @Output() fields = new EventEmitter<any>()

  hide: boolean = true

  passwordValidators = [
    Validators.required,
    ValidatorsService.patternValidator(/\d/, { hasNumber: true }),
    ValidatorsService.patternValidator(/[A-Z]/, { hasCapitalCase: true }),
    ValidatorsService.patternValidator(/[a-z]/, { hasSmallCase: true }),
    ValidatorsService.patternValidator(/[ !@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/, { hasSpecialCharacter: true }),
    Validators.minLength(8)
  ]

  signUpForm = this.fb.group({
    name: ['', [Validators.required]],
    lastname: ['', [Validators.required]],
    email: ['', [
      Validators.required,
      ValidatorsService.patternValidator(/([a-z\d\.-]+)@([a-z\d-]+)\.([a-z]{2,8})(\.[a-z]{2,8})?/, { validEmail: true })
    ]],
    password: ['', this.passwordValidators],
    confirmPassword: ['', this.passwordValidators],
    role: ['']
  })

  signUpFormClient = this.fb.group({
    companyName: ['', [Validators.required]],
    companyEmail: ['', [
      Validators.required,
      ValidatorsService.patternValidator(/([a-z\d\.-]+)@([a-z\d-]+)\.([a-z]{2,8})(\.[a-z]{2,8})?/, { validEmail: true })
    ]]
  })

  signInForm = this.fb.group({
    email: ['', [
      Validators.required,
      ValidatorsService.patternValidator(/([a-z\d\.-]+)@([a-z\d-]+)\.([a-z]{2,8})(\.[a-z]{2,8})?/, { validEmail: true })
    ]],
    password: ['', this.passwordValidators],
    accountSelectType: [null, Validators.required]
  })

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void { }

  /* addValidator() {
    this.user.password = this.signUpForm.controls.password.value
    this.signUpForm.controls.confirmPassword.addValidators(ValidatorsService.passValidator(this.user.password, { samePass: true }))
    this.signUpForm.controls.confirmPassword.updateValueAndValidity()
  } */

  sendForm() {
    let user: Customer | Client | User

    if (this.accountType === 'customer') {

      user = {
        name: this.signUpForm.controls.name.value?.trim(),
        lastname: this.signUpForm.controls.lastname.value?.trim(),
        email: this.signUpForm.controls.email.value!.trim().toLowerCase(),
        password: this.signUpForm.controls.password.value!
      }

      this.fields.emit([user, this.signUpForm.controls.confirmPassword.value])

    } else if (this.accountType === 'client') {

      user = {
        companyName: this.signUpFormClient.controls.companyName.value?.trim(),
        companyEmail: this.signUpFormClient.controls.companyEmail.value?.trim(),
        name: this.signUpForm.controls.name.value?.trim(),
        lastname: this.signUpForm.controls.lastname.value?.trim(),
        email: this.signUpForm.controls.email.value!.trim().toLowerCase(),
        password: this.signUpForm.controls.password.value!
      }


      this.fields.emit([user, this.signUpForm.controls.confirmPassword.value])

    } else if (this.accountType === 'user') {

      user = {
        name: this.signUpForm.controls.name.value?.trim(),
        lastname: this.signUpForm.controls.lastname.value?.trim(),
        email: this.signUpForm.controls.email.value!.trim().toLowerCase(),
        password: this.signUpForm.controls.password.value!,
        role: this.signUpForm.controls.role.value?.trim()
      }


      this.fields.emit([user, this.signUpForm.controls.confirmPassword.value])

    } else {

      user = {
        email: this.signInForm.controls.email.value!.trim().toLowerCase(),
        password: this.signInForm.controls.password.value!
      }
      let accountTypeSelected = this.signInForm.controls.accountSelectType.value!
      let values = {user, accountTypeSelected}
      
      this.fields.emit(values)

    }

  }

}
