import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentRegisterComponent } from './student-register/student-register.component';
import { TeacherRegisterComponent } from './teacher-register/teacher-register.component';
import { LoginComponent } from './login/login.component';
import { AdminhomeComponent } from './adminhome/adminhome.component';
import { StudenthomeComponent } from './studenthome/studenthome.component';
import { TeacherhomeComponent } from './teacherhome/teacherhome.component';
import { authGuard } from './auth.guard';
import { IndexComponent } from './index/index.component';

const routes: Routes = [
  {path:'register',component:StudentRegisterComponent},
  {path:'teacher',component:TeacherRegisterComponent},
  {path:'login',component:LoginComponent},
  {path:'admin_home',component:AdminhomeComponent, canActivate: [authGuard]},
  {path:'student_home',component:StudenthomeComponent},
  {path:'teacher_home',component:TeacherhomeComponent},
  {path:'index',component:IndexComponent},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
