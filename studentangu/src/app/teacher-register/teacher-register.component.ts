import { Component } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-teacher-register',
  templateUrl: './teacher-register.component.html',
  styleUrls: ['./teacher-register.component.css']
})
export class TeacherRegisterComponent {

  teacher={
    first_name:'',
    last_name:'',
    username:'',
    email:'',
    password:'',
    address:'',
    phone:'',
    salary:0,
    experience:0,
    };

    selectedFile: File | null = null;

    constructor(private authService: AuthService){}

    onFileSelect(event:any){
      this.selectedFile=event.target.files[0];
    }

    onRegister(form:any){
      const formData= new FormData();//FormData is required if you are uploading files
      //you must use FormData because angular cannot sent multipart/form-data without it

      formData.append('teacher.first_name',this.teacher.first_name);
      formData.append('teacher.last_name',this.teacher.last_name);
      formData.append('teacher.username',this.teacher.username);
      formData.append('teacher.email',this.teacher.email);
      formData.append('teacher.password',this.teacher.password);
      formData.append('teacher.usertype','teacher');
      formData.append('teacher.address',this.teacher.address);
      formData.append('teacher.phone_number',this.teacher.phone);
      formData.append('salary',this.teacher.salary.toString());
      formData.append('experience',this.teacher.experience.toString());
      if(this.selectedFile){
        formData.append('teacher_pic',this.selectedFile);
      }
      this.authService.registerTeacher(formData).subscribe({
        next: res=> alert('teacher registered successfully'),
        error: err =>{
          console.error('Registration error:',err);
          alert('Teacher registration failed');
        }
      });
      
    }

}
