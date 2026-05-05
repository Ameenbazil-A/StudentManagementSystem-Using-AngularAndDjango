import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-studenthome',
  templateUrl: './studenthome.component.html',
  styleUrls: ['./studenthome.component.css']
})
export class StudenthomeComponent  implements OnInit{
  section:string='viewprofile'
  student:any;
  teachers: any[]=[]

  constructor(private http: HttpClient,private authService:AuthService) {}

  ngOnInit() {
    this.getProfile();
    this.viewTeachers();
    
  }

  getProfile() {
    this.http.get<any>('http://127.0.0.1:8000/api/student/profile/').subscribe({
      next: data =>  this.student=data,
      error : err => console.error('profile load failed',err)
    });
  }

  viewTeachers() {
    this.http.get<any[]>('http://127.0.0.1:8000/api/teachers/list/').subscribe({
      next: data =>  this.teachers=data,
      error : err => console.error('failed to load teachers',err)

    });
  }

  updateProfile(){
    this.http.put<any>('http://127.0.0.1:8000/api/student/update/', this.student).subscribe({
      next:()=>{
        alert('profile updated');
        this.getProfile();

      },
      error: err=> console.error('update failed,err')
    });
  }

  logout(){
    this.authService.logout();
  }



}
