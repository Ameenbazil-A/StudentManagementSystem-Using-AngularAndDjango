import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-teacherhome',
  templateUrl: './teacherhome.component.html',
  styleUrls: ['./teacherhome.component.css']
})
export class TeacherhomeComponent implements OnInit {
  section:string='viewprofile'
  teacher:any;
  students: any[]=[];
  editing=false

  
    constructor(private http: HttpClient,private authService:AuthService) {}
  
    ngOnInit() {
      this.getProfile();
      this.fetcheStudents();
      
    }
  
    getProfile() {
      this.http.get<any>('http://127.0.0.1:8000/api/teacher/profile/').subscribe({
        next: data =>  this.teacher=data,
        error : err => console.error('profile load failed',err)
      });
    }

    fetcheStudents(){
      this.http.get<any[]>('http://127.0.0.1:8000/api/students/list/').subscribe({
        next: data=> this.students=data,
        error: err=> console.error('failed to load students',err)
      });
      // console.log(this.students)
    }


    updateProfile(){
      const formData= new FormData();


      formData.append('teacher.first_name',this.teacher.teacher.first_name);
      formData.append('teacher.last_name',this.teacher.teacher.last_name);
      formData.append('teacher.email',this.teacher.teacher.email);
      formData.append('teacher.address',this.teacher.teacher.address);
      formData.append('teacher.phone_number',this.teacher.teacher.phone_number);
      formData.append('experience',this.teacher.experience.toString());
      formData.append('salary',this.teacher.salary.toString());

      this.http.put('http://127.0.0.1:8000/api/teacher/update/', formData).subscribe({
        next: res=>{
          alert('profile updated successfully');
          this.editing=false;
        },
        error: err=>{
          console.error('update failed',err);
          alert('update failed')
        }
      });

    }

    logout(){
    this.authService.logout();
  }

}
