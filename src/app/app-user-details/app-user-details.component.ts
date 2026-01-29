import { Component, OnInit } from '@angular/core';
import { CapitalizePipe } from '../pipes/capitalize.pipe';
import { AbstractControl, FormBuilder, FormGroup, ValidatorFn, Validators, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { UserComponent } from '../user/user.component';


export function validateUsername(userList: string[]): ValidatorFn {
  return (control: AbstractControl) : ValidationErrors | null => {
    if (! control.value) {
      return null; // No value, no error
    }
    if (control.value.length < 3) {
      return { usernameTooShort: true };
    }
    if (userList && userList.map(u => u.toLowerCase()).includes(control.value.toLowerCase())) {
      return { usernameexists: true };
    }
    return null;
  };
}


//  export function validateUsername(control: any, userList:any) {
//     if (control.value && control.value.length < 3) {
//       return { usernameTooShort: true };
//     }
//     if (control.value && userList && userList.includes(control.value)) {
//       return { usernameexists: true };
//     }
//     return null;
//   }
@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [CapitalizePipe, ReactiveFormsModule, CommonModule],
  templateUrl: './app-user-details.component.html',
  styleUrls: ['./app-user-details.component.css']
})
export class AppUserDetailsComponent implements OnInit {

  userForm !: FormGroup;
  userList = ['Alice', 'Bob', 'Charlie'];
  showUserForm = false;
  constructor(private fb: FormBuilder, private dialog: MatDialog) { }
  user = {
    name: '',
    email: 'user@example.com',
    phone: '+91 9XXXXXXXXX',
    city: 'Akluj, Maharashtra',
    joinedOn: 'March 2023'
  };
  ngOnInit(): void {
    // Initialize user details here
    const userDetails = localStorage.getItem('user-details');
    if (userDetails) {
      this.user.name = JSON.parse(userDetails).username;
      console.log('User Details:', this.user);
    }
    this.initUserForm();
  }

  initUserForm() {
    this.userForm = this.fb.group({
      name: ['', Validators.required, validateUsername(this.userList)],
      email: [''],
      phone: [''],
      city: [''],
    });
  }

  openAddUserModal(){
    this.dialog.open(UserComponent, {
    width: '500px',
    disableClose: true,
    data: { mode: 'add' }
  });

  }
  addUser() {
    this.showUserForm = true;
  }

  onSubmit(){

  }
 
}
