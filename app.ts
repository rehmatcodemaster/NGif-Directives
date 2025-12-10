import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, FormsModule, NgIf, NgFor],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  // login = false;
  block=0

  updateBlock(){
     this.block++;
  }
}
