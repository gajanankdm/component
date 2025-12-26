import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Imovie } from '../../models/movie';
import { moviesData } from '../../const/movie';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.scss']
})
export class MoviesComponent implements OnInit {
  moviesArr: Array<Imovie> = moviesData
  editid!: string
  constructor(private _snackbar: MatSnackBar) { }

  ngOnInit(): void {
  }

  @ViewChild('movietitle') movietitle!: ElementRef
  @ViewChild('moviedes') moviedes!: ElementRef
  @ViewChild('movieurl') movieurl!: ElementRef

  iseditmode: boolean = false


  onAdddMovie() {
   if (this.movietitle.nativeElement.value.length === 0) return;

    let obj: Imovie = {

      id: Date.now().toString(),
      name: this.movietitle.nativeElement.value,
      description: this.moviedes.nativeElement.value,
      image: this.movieurl.nativeElement.value

    }


    this.movietitle.nativeElement.value = "";
    this.moviedes.nativeElement.value = ""
    this.movieurl.nativeElement.value = ""

    this.moviesArr.unshift(obj)
    this._snackbar.open(`Movie Added Successfully Here`, "Close", {
      horizontalPosition: 'center',
      verticalPosition: 'top',
      duration: 3000
    })
  }


  trackById(_index: number, movie: Imovie) {
    return movie.id
  }

  onremove(id: string) {
    let getindex = this.moviesArr.findIndex(a => a.id === id)
    this.moviesArr.splice(getindex, 1)
 this._snackbar.open(`Movie is Deleted Successfully`, "Close", {
      horizontalPosition: 'center',
      verticalPosition: 'top',
      duration: 3000
    })
  }


  onedit(movie: Imovie) {
    this.editid = movie.id;
    this.movietitle.nativeElement.value = movie.name;
    this.moviedes.nativeElement.value = movie.description;
    this.movieurl.nativeElement.value = movie.image;

    this.iseditmode = true

  }

  onupdate() {
    if (this.movietitle.nativeElement.value.length === 0) return;

    let updated: Imovie = {
      id: this.editid,
      name: this.movietitle.nativeElement.value,
      description: this.moviedes.nativeElement.value,
      image: this.movieurl.nativeElement.value
    }
    this.movietitle.nativeElement.value = "";
    this.moviedes.nativeElement.value = ""
    this.movieurl.nativeElement.value = ""

    let getindex = this.moviesArr.findIndex(a => a.id === updated.id);
    this.moviesArr[getindex] = updated
     this._snackbar.open(`Movie is Updated Successfully`, "Close", {
      horizontalPosition: 'center',
      verticalPosition: 'top',
      duration: 3000
    })
  }

}
