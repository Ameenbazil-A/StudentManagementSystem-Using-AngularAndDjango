import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient,private router:Router) { }

  registerStudent(data:any){
    return this.http.post('http://127.0.0.1:8000/register/student/',data)
  }

  registerTeacher(data:any){
    return this.http.post('http://127.0.0.1:8000/register/teacher/',data)
  }

  loginUser(credentials:any){
    return this.http.post('http://127.0.0.1:8000/register/login/',credentials)
  }


  logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('usertype');
    localStorage.removeItem('is_superuser');
    this.router.navigate(['/login'])
  }
}
