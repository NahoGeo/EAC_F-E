import { Component, OnInit } from '@angular/core';
import { Client } from 'src/app/interfaces/client';
import { Customer } from 'src/app/interfaces/customer';
import { Response } from 'src/app/interfaces/response';
import { User } from 'src/app/interfaces/user';
import { ApiService } from 'src/app/services/api.service';
import { SingUpService } from 'src/app/services/sign/sing-up.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { UsersService } from 'src/app/services/users.service';

declare type Column = {
  columnDef: string
  header: string
  cell: any
}

@Component({
  selector: 'app-users-config',
  templateUrl: './users-config.component.html',
  styleUrls: ['./users-config.component.scss']
})
export class UsersConfigComponent implements OnInit {

  waiting = false
  editUser = false

  userToEdit: User = {
    name: '',
    lastname:'',
    email:'',
    role:''
  }
  roles!: Array<any>

  usersList: Array<User> = []
  displayedUsersColumns: Array<string> = [];
  usersColumnsNames: Array<string> = []
  dataUsersSource: Array<User> = [];
  usersColums: Array<Column> = []

  customersList: Array<Customer> = []
  displayedCustomersColumns: Array<string> = [];
  customersColumnsNames: Array<string> = []
  dataCustomersSource: Array<Customer> = [];
  customersColums: Array<Column> = []

  clientsList: Array<Client> = []
  displayedClientsColumns: Array<string> = [];
  clientsColumnsNames: Array<string> = []
  dataClientsSource: Array<Client> = [];
  clientsColums: Array<Column> = []

  constructor(
    private singnUpSvc: SingUpService,
    private usersSvc: UsersService,
    private apiSvc: ApiService,
    private snack: SnackBarService
  ) { }

  ngOnInit(): void {
    this.fillUsers()
  }

  fillUsers() {
    this.waiting = true
    let clientObserver = {
      next: (res: Response) => {
        if (res.error) {
          this.snack.showSnackBar(res.message, 'cerrar', 'error')
          this.waiting = false
        } else {
          this.clientsList = res.data
          this.generateClientsTables()
        }
      },
      error: (err: any) => {
        console.error(err)
        this.waiting = false
      }
    }
    let customerObserver = {
      next: (res: Response) => {
        if (res.error) {
          this.snack.showSnackBar(res.message, 'cerrar', 'error')
          this.waiting = false
        } else {
          this.customersList = res.data
          this.usersSvc.getUsers('clients').subscribe(clientObserver)
          this.generateCustomersTables()
        }
      },
      error: (err: any) => {
        console.error(err)
        this.waiting = false
      }
    }
    let userObserver = {
      next: (res: Response) => {
        if (res.error) {
          this.snack.showSnackBar(res.message, 'cerrar', 'error')
          this.waiting = false
        } else {
          this.usersList = res.data
          this.usersSvc.getUsers('customers').subscribe(customerObserver)
          this.generateUsersTables()
        }
      },
      error: (err: any) => {
        console.error(err)
        this.waiting = false
      }
    }

    this.usersSvc.getUsers('users').subscribe(userObserver)
  }

  generateUsersTables() {
    this.usersColums = [
      {
        columnDef: '_id',
        header: 'ID',
        cell: (element: User) => `${element._id}`,
      },
      {
        columnDef: 'name',
        header: 'Nombre',
        cell: (element: User) => `${element.name}`,
      },
      {
        columnDef: 'lastname',
        header: 'Apellido',
        cell: (element: Customer) => `${element.lastname}`,
      },
      {
        columnDef: 'email',
        header: 'Correo',
        cell: (element: User) => `${element.email}`,
      },
      {
        columnDef: 'phoneNumber',
        header: 'Teléfono',
        cell: (element: User) => `${element.phoneNumber}`,
      },
      {
        columnDef: 'role',
        header: 'Role',
        cell: (element: User) => `${element.role.role}`,
      }
    ];
    this.dataUsersSource = this.usersList;
    this.displayedUsersColumns = this.usersColums.map(c => c.columnDef);
  }

  generateCustomersTables() {
    this.customersColums = [
      {
        columnDef: '_id',
        header: 'ID',
        cell: (element: Customer) => `${element._id}`,
      },
      {
        columnDef: 'name',
        header: 'Nombre',
        cell: (element: Customer) => `${element.name}`,
      },
      {
        columnDef: 'lastname',
        header: 'Apellido',
        cell: (element: Customer) => `${element.lastname}`,
      },
      {
        columnDef: 'email',
        header: 'Correo',
        cell: (element: Customer) => `${element.email}`,
      },
      {
        columnDef: 'phoneNumber',
        header: 'Teléfono',
        cell: (element: Customer) => `${element.phoneNumber}`,
      },
    ];
    this.dataCustomersSource = this.customersList;
    this.displayedCustomersColumns = this.customersColums.map(c => c.columnDef);
  }

  generateClientsTables() {
    this.clientsColumnsNames = ['ID', 'Nombre', 'Correo', 'Teléfono', 'Compañia', 'Correo de ventas']
    this.clientsColums = [
      {
        columnDef: '_id',
        header: 'ID',
        cell: (element: Client) => `${element._id}`,
      },
      {
        columnDef: 'name',
        header: 'Nombre',
        cell: (element: Client) => `${element.name}`,
      },
      {
        columnDef: 'lastname',
        header: 'Apellido',
        cell: (element: Customer) => `${element.lastname}`,
      },
      {
        columnDef: 'email',
        header: 'Correo',
        cell: (element: Client) => `${element.email}`,
      },
      {
        columnDef: 'phoneNumber',
        header: 'Teléfono',
        cell: (element: Client) => `${element.phoneNumber}`,
      },
      {
        columnDef: 'companyName',
        header: 'Compañia',
        cell: (element: Client) => `${element.companyName}`,
      },
      {
        columnDef: 'companyEmail',
        header: 'Correo de ventas',
        cell: (element: Client) => `${element.companyEmail}`,
      },
    ];
    this.dataClientsSource = this.clientsList;
    this.displayedClientsColumns = this.clientsColums.map(c => c.columnDef);
    
    this.waiting = false
  }

  activateEdit(e: string) {
    this.waiting = true
    this.editUser = true
    let observer = {
      next: (res: Response) => {
        if (res.error) {
          this.snack.showSnackBar(res.message, 'Cerrar', 'error')
        }else{
          this.userToEdit = res.data
          this.getRoles()
        }
      }
    }
    this.usersSvc.getUser(e).subscribe(observer)
  }

  getRoles() {
    let observer = {
      next: (res: any) => {
        if (res.error) {
          this.snack.showSnackBar(res.message, 'Cerrar', 'error')
        } else {
          this.roles = res.data
        }
        this.waiting = false
      },
      error: (err: any) => {
        console.error('error recibido del servidor', err)
        this.waiting = false
        this.snack.showSnackBar('Error en el servidor', 'Cerrar', 'error')
      }
    }
    this.apiSvc.getRoles().subscribe(observer)
  }

  restartEdit() {
    this.editUser = false
    this.userToEdit = {
      name: '',
      lastname: '',
      email: '',
      role: ''
    }
  }

}
