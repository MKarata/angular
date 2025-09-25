import { Component } from '@angular/core';
import { PersonService } from '../person.service';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-person-form',
  standalone: true,  
  imports: [CommonModule, FormsModule, HttpClientModule],
  providers: [PersonService], 
  templateUrl: './person-form.component.html',
  styleUrl: './person-form.component.css'
})
export class PersonFormComponent {

  employees: any[] = [];  

  name: string = '';
  location: string = '';
  pincode: number = 0;

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    // Fetch persons from the backend API when the component initializes
    this.getEmployees();
  }

  onSubmit() {
    const newPerson = { name: this.name, location: this.location, pincode: this.pincode };
    this.personService.addPerson(newPerson).subscribe(response => {
      console.log('employee details added:', response);
    },
  error => console.log(error));
  }

  getEmployees() {
    this.personService.getEmployees().subscribe(response => {
      console.log('employess Details...', response);
      },
      error => console.log('There was an error!', error));
  }

}
