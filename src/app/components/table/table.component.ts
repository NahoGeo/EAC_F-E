import { Component, Input, Output, ViewChild, OnInit, AfterViewInit, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatPaginator, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit, AfterViewInit {

  waiting: boolean = false

  @Input() displayedColumns: Array<string> = []
  @Input() columns: Array<any> = []
  @Input() dataSource: any = []

  @Output() clickAction = new EventEmitter<any>()
  @Output() pageMovement = new EventEmitter<any>()

  //variables y funciones para el paginador
  @Input() length!: number;
  pageSize = 10;
  pageIndex = 0;
  pageSizeOptions = [10, 25, 50];
  showPageSizeOptions = true;
  limit = 10
  skip = 0
  filter = ''

  handlePageEvent(e: PageEvent) {
    //this.length = e.length;
    this.pageSize = e.pageSize;
    this.pageIndex = e.pageIndex;
    this.callNext()
  }

  setPageSizeOptions(setPageSizeOptionsInput: string) {
    if (setPageSizeOptionsInput) {
      this.pageSizeOptions = setPageSizeOptionsInput.split(',').map(str => +str);
    }
  }

  callNext() {
    this.limit = this.pageSize
    this.skip = this.pageSize * this.pageIndex
    this.pageMovement.emit({ limit: this.limit, skip: this.skip, filter: this.filter })
    this.cdr.detectChanges()
  }
  //final de las variables y funciones del paginador

  constructor(private _liveAnnouncer: LiveAnnouncer, private cdr: ChangeDetectorRef) { }

  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.dataSource = new MatTableDataSource(this.dataSource);
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  /** Announce the change in sort state for assistive technology. */
  announceSortChange(sortState: Sort) {
    // This example uses English messages. If your application supports
    // multiple language, you would internationalize these strings.
    // Furthermore, you can customize the message to add additional
    // details about the values being sorted.
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }

  applyFilter() {//e: HTMLInputElement
    /* const filterValue = e.value
    this.dataSource.filter = filterValue.trim().toLowerCase();
    this.filter = filterValue.trim().toLowerCase(); */
    console.log(this.filter)
    this.pageMovement.emit({ limit: this.limit, skip: this.skip, filter: this.filter })
  }

  rowClicked(id: string) {
    this.clickAction.emit(id)
  }
}
