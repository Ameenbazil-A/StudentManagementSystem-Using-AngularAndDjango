import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-adminhome',
  templateUrl: './adminhome.component.html',
  styleUrls: ['./adminhome.component.css']
})
export class AdminhomeComponent {

section:string='teachers'
teachers: any[]=[];
students: any[]=[];

  constructor(private http:HttpClient,private authService:AuthService){}

  ngOnInit(): void{
    this.fetchTeachers();
    this.fetchStudents();
}
  fetchTeachers() {
    this.http.get<any[]>('http://127.0.0.1:8000/api/admin/teachers/').subscribe({

      next: data => this.teachers =data,
      error: err => console.error('Failed to load teachers',err)
    });
    console.log(this.teachers,'/////////????????')
  }

  getImageUrl(imagePath:string):string{
    return `http://127.0.0.1:8000${imagePath}`
  }

  approveTeacher(id: number){
    this.http.post(`http://127.0.0.1:8000/api/admin/approve-teacher/${id}/`,{}).subscribe({
      next: () => {
        alert('Teacher approved');
        this.fetchTeachers();
      },
      error: err => console.error('Approval failed',err)
    });
  }

  deleteTeacher(id: number){
    if (!confirm('Are you sure you want to delete this teacher?')) return;

    this.http.delete(`http://127.0.0.1:8000/api/admin/delete-teacher/${id}/`).subscribe({
      next: ()=>{
        alert('teacher deleted');
        this.fetchTeachers();

      },
      error: err=> console.error('Delete failed', err)
    });
  }


  fetchStudents() {
    this.http.get<any[]>('http://127.0.0.1:8000/api/admin/students/').subscribe({

      next: data => this.students =data,
      error: err => console.error('Failed to load students',err)
    });
    console.log(this.students,'/////////????????')
  }

  approveStudent(id: number){
    this.http.post(`http://127.0.0.1:8000/api/admin/approve-student/${id}/`,{}).subscribe({
      next: () => {
        alert('Students approved');
        this.fetchStudents();
      },
      error: err => console.error('Approval failed',err)
    });
  }



  deleteStudent(id: number){
    if (!confirm('Are you sure you want to delete this student?')) return;

    this.http.delete(`http://127.0.0.1:8000/api/admin/delete-student/${id}/`).subscribe({
      next: ()=>{
        alert('student deleted');
        this.fetchStudents();

      },
      error: err=> console.error('Delete failed', err)
    });
  }  

  logout(){
    this.authService.logout();
  }

}
