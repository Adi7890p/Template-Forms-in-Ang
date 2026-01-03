import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form class="row g-3 needs-validation" (ngSubmit)="onSave()" #userForm="ngForm" novalidate>
  <div class="col-md-4">
    <label for="validationCustom01" class="form-label">First name</label>
    <input #firstName="ngModel" name="firstName" [(ngModel)]="usrObj.firstName" type="text" class="form-control" id="validationCustom01" minlength="3" required>
      @if(firstName.errors?.['required'] && firstName.touched ){
        <p class="text-danger">Fill out this field</p>      
       }
       @else if(firstName.errors?.['minlength']){
        <p class="text-danger">Minimum 3 characters</p>
       }
  </div>
  <div class="col-md-4">
    <label for="validationCustom02" class="form-label">Last name</label>
    <input #lastName="ngModel" name="lastName" [(ngModel)]="usrObj.lastName" type="text" class="form-control" id="validationCustom02" minlength="4" required>
    @if(lastName.errors?.['required'] && lastName.touched){
      <p class="text-danger">Fill out this field</p>      
    }
    @else if(lastName.errors?.['minlength']){
      <p class="text-danger">Minimum 4 characters</p>
    }
  </div>
  <div class="col-md-4">
    <label for="validationCustomUsername" class="form-label">Username</label>
    <div class="input-group has-validation">
      <span class="input-group-text" id="inputGroupPrepend">&#64;</span>
      <input #userName="ngModel" name="userName" type="email" [(ngModel)]="usrObj.userName" class="form-control" id="validationCustomUsername" aria-describedby="inputGroupPrepend" pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$" required />
      @if(userName.errors?.['required'] && userName.touched){
        <p class="text-danger">Fill out this field</p>      
      }
      @else if (userName.invalid && userName.touched) {
        <p class="text-danger">Enter a valid email</p>
      }
      
    </div>
  </div>
  <div class="col-md-6">
    <label for="validationCustom03" class="form-label">City</label>
    <input #city="ngModel" name="city" [(ngModel)]="usrObj.city" type="text" class="form-control" id="validationCustom03" required>
    @if(city.errors?.['required'] && city.touched){
      <p class="text-danger">Fill out this field</p>      
    }
  </div>
  <div class="col-md-3">
    <label for="validationCustom04" class="form-label">State</label>
    <select #state="ngModel" name="state" [(ngModel)]="usrObj.state" class="form-select" id="validationCustom04" required>
      <option selected disabled value="">Choose...</option>
      <option>Gujarat</option>
      <option>Maharastra</option>
      <option>UP</option>

    </select>
    @if(state.errors?.['required'] && state.touched){
      <p class="text-danger">Choose a state</p>      
    }
  </div>
  <div class="col-md-3">
    <label for="validationCustom05" class="form-label">Zip</label>
    <input #zip="ngModel" name="zip" [(ngModel)]="usrObj.zip" type="text" class="form-control" id="validationCustom05" required maxlength="6">
    @if(zip.errors?.['required'] && zip.touched){
      <p class="text-danger">Fill out this field</p>      
    }
    @else if(zip.errors?.['maxlength']){
      <p class="text-danger">Maximum 6 digits</p>
    }
  </div>
  <div class="col-12">
    <div class="form-check">
      <input #isAgree="ngModel" name="isAgree" [(ngModel)]="usrObj.isAgree" class="form-check-input" type="checkbox" value="" id="invalidCheck" required>
      <label class="form-check-label" for="invalidCheck">
        Agree to terms and conditions
      </label>
      @if(isAgree.errors?.['required'] && isAgree.touched){
        <p class="text-danger">Check out this Terms</p>      
      }
   
    </div>
  </div>
  <div class="col-12">
    <button class="btn btn-primary" [disabled]="!userForm.valid" (click)="onSubmit()" type="submit" >Submit form</button>
  </div>
  
</form>
  `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angForm';
  isSubmitted = false;


  usrObj = {
    firstName: '',
    lastName: '',
    userName: '',
    city: '',
    state: '',
    zip: '',
    isAgree: false,
  }




  onSubmit() {
    this.isSubmitted = true;
    console.log(this.isSubmitted);

  }

  onSave(){
    alert('Saved');
  }
}
