import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginData={
    username:'',
    password:''
  };

  constructor(private authService:AuthService,private router: Router){}

  onLogin(form:NgForm){
    if(form.invalid) return;

    this.authService.loginUser(this.loginData).subscribe({
      next: (res: any)=>{
        console.log('Login Response:',res);
        localStorage.setItem('token',res.token);
        localStorage.setItem('usertype',res.usertype);
        localStorage.setItem('is_superuser',res.is_superuser);

        if(res.is_superuser || res.usertype ==='admin'){
          console.log("admin home")
          this.router.navigate(['/admin_home']);
        }else if(res.usertype ==='teacher'){
          this.router.navigate(['/teacher_home']);
        }else if(res.usertype ==='student'){
          this.router.navigate(['/student_home']);
        }else{
          console.log("not going to any module")
          this.router.navigate(['/']);
        }
      },
      error:err =>{
        alert('Login Failed');
        console.error(err);
      }
    });
  }

}
