import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { PersonFormComponent } from '../person-form/person-form.component';
import { AppComponent } from '../app.component';
import { PersonService } from '../person.service';



@NgModule({
  declarations: [
    AppComponent,
    PersonFormComponent
  ],

  imports: [
    CommonModule,
    HttpClientModule,
    BrowserModule,
    FormsModule
  ],
  providers: [PersonService],
  bootstrap: [AppComponent]
})
export class AppModule { }
