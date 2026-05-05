"""
URL configuration for studentproject project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from studentapp import views
from rest_framework.authtoken.views import obtain_auth_token
from django.conf import settings
from django.conf.urls.static import static



urlpatterns = [
    path('admin/', admin.site.urls),
    path('register/student/',views.StudentRegisterView.as_view(),name='student_registration'),
    path('register/teacher/',views.TeacherRegisterView.as_view(),name='teacher_registration'),
    path('register/login/',views.CustomLoginView.as_view(),name='custom_login'),

    path('api/admin/teachers/',views.TeacherListView.as_view(),name='admin_teacher_view'),
    path('api/admin/approve-teacher/<int:pk>/',views.ApproveTeacherView.as_view()),
    path('api/admin/delete-teacher/<int:pk>/',views.DeleteTeacherView.as_view()),


    path('api/admin/students/',views.StudentListView.as_view(),name='admin_student_view'),
    path('api/admin/approve-student/<int:pk>/',views.ApproveStudentView.as_view()),
    path('api/admin/delete-student/<int:pk>/',views.DeleteStudentView.as_view()),

    path('api/student/profile/',views.StudentProfileView.as_view(),name='student-profile'),
    path('api/teacher/profile/',views.TeacherProfileView.as_view(),name='teacher-profile'),

    path('api/teachers/list/',views.AllTeachersListview.as_view(),name='teacher-list-view'),
    path('api/students/list/',views.AllStudentsListview.as_view(),name='student-list-view'),


    path('api/student/update/',views.StudentProfileUpdateView.as_view(),name='student-update'),
    path('api/teacher/update/',views.TeacherProfileUpdateView.as_view(),name='teacher-update'),
    






]

if settings.DEBUG:
    urlpatterns +=static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)
