import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeTable } from "./components/employee-table/employee-table";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EmployeeTable,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('rare_crew');
}
