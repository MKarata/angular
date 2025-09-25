import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface Person {
  id?: number;
  name: string;
  location: string;
  pincode: number;
}

@Injectable({
  providedIn: 'root'
})


export class PersonService {

  private apiUrl = 'http://localhost:8081/api/employeesInfo';

  constructor(private http : HttpClient) { }

  addPerson(person: any): Observable<any> {
    return this.http.post(this.apiUrl, person);
  }

  getEmployees() : Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
