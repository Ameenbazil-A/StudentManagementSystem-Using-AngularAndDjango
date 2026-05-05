import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-register',
  templateUrl: './student-register.component.html',
  styleUrls: ['./student-register.component.css']
})
export class StudentRegisterComponent {

  student={
    first_name:'',
    last_name:'',
    username:'',
    email:'',
    password:'',
    address:'',
    phone:'',
    guardian:'',
    };

    constructor(private  authService: AuthService){}

    onRegister(form: NgForm) {
      if (form.invalid) return;

      const studentData={

        student: {
          first_name:this.student.first_name,
          last_name:this.student.last_name,
          username:this.student.username,
          email:this.student.email,
          password:this.student.password,
          usertype: 'student',
          address:this.student.address,
          phone_number:this.student.phone,
        },
        guardian: this.student.guardian,
      };

      this.authService.registerStudent(studentData).subscribe({
        next: res=> {
          alert('student registered successfully!');
          form.resetForm();
        },
        error: err => {
          alert('registration failed');
          console.error(err);
        }
      });
    }  

}
