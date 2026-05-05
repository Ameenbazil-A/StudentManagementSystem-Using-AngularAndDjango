from django.shortcuts import render
from .models import Teacher,Student
from .serializers import UserSerializer,StudentSerializer,TeacherSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser,FormParser
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated

# Create your views here.

class StudentRegisterView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]
    def post(self,request):
        serializer=StudentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            print(serializer.errors)
            return Response({'message':'student registered successfully'})
        else:
            print(serializer.errors,'else')
        return Response(serializer.errors)
    

class TeacherRegisterView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    parser_classes= [MultiPartParser,FormParser]

    def post(self,request):
        print(request.data)
        serializer=TeacherSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({'message':'Teacher registered successfully'})
        print("serializer errors:",serializer.errors)
        return Response(serializer.errors)
    


class CustomLoginView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    

    def post(self,request):
        username=request.data.get("username")
        password=request.data.get("password")
        user=authenticate(username=username,password=password)
        if user:
            if user.usertype =='teacher':
                try:
                    teacher=Teacher.objects.get(teacher_id=user)
                    if not teacher.is_approved:
                        return Response({"error":"Teacher not approved."},status=403)
                except:
                    return Response({"error": "Teacher profile not found."},status=403)
            token,_=Token.objects.get_or_create(user=user)
            return Response({
                "token":token.key,
                "usertype":user.usertype,
                "is_superuser":user.is_superuser

            })        
        return Response({"error":"invalid credentials"}, status=401)
    


class TeacherListView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self,request):
        if not request.user.is_superuser:
            return Response({'datails':'only admin can view this.'},status=403)
        #print(request.data,"////////")


        teachers=Teacher.objects.all()
        serializer=TeacherSerializer(teachers,many=True)
        return Response(serializer.data)


class ApproveTeacherView(APIView):
    authentication_classes=[TokenAuthentication]
    permission_classes=[IsAuthenticated]
    def post(self, request ,pk):
        try:
            teacher= Teacher.objects.get(pk=pk)
            teacher.is_approved=True
            teacher.save()
            return Response({"message":"Teacher approved"})
        except Teacher.DoesNotExist:
            return Response({"error": "Teacher not found"})
        

class DeleteTeacherView(APIView):
    authentication_classes=[TokenAuthentication]
    permission_classes=[IsAuthenticated]
    def delete(self, request ,pk):
        try:
            teacher= Teacher.objects.get(pk=pk)
            teacher.teacher_id.delete()
            teacher.delete()
            return Response({"message":"Teacher delete"})
        except Teacher.DoesNotExist:
            return Response({"error": "Teacher not found"})        
        



class StudentListView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self,request):
        if not request.user.is_superuser:
            return Response({'datails':'only admin can view this.'},status=403)
        #print(request.data,"////////")


        students=Student.objects.all()
        serializer=StudentSerializer(students,many=True)
        return Response(serializer.data)



class ApproveStudentView(APIView):
    authentication_classes=[TokenAuthentication]
    permission_classes=[IsAuthenticated]
    def post(self, request ,pk):
        try:
            student= Student.objects.get(pk=pk)
            student.is_approved=True
            student.save()
            return Response({"message":"student approved"})
        except Teacher.DoesNotExist:
            return Response({"error": "student not found"})




class DeleteStudentView(APIView):
    authentication_classes=[TokenAuthentication]
    permission_classes=[IsAuthenticated]
    def delete(self, request ,pk):
        try:
            student= Student.objects.get(pk=pk)
            student.student_id.delete()
            student.delete()
            return Response({"message":"student delete"})
        except Teacher.DoesNotExist:
            return Response({"error": "Teacher not found"})        
        



class StudentProfileView(APIView):
    authentication_classes=[TokenAuthentication]
    permission_classes=[IsAuthenticated]

    def get(self,request):
        try:
            student= Student.objects.get(student_id=request.user)
            print(student)
            print(request.user)
            serializer=StudentSerializer(student)
            return Response(serializer.data)
        except Student.DoesNotExist:
            return Response({"error":"student not found"})
        



class TeacherProfileView(APIView):
    authentication_classes=[TokenAuthentication]
    permission_classes=[IsAuthenticated]

    def get(self,request):
        try:
            teacher= Teacher.objects.get(teacher_id=request.user)
        
            print(request.user)
            serializer=TeacherSerializer(teacher)
            return Response(serializer.data)
        except Teacher.DoesNotExist:
            return Response({"error":"teacher not found"})        
        

class AllTeachersListview(APIView):
    authentication_classes=[TokenAuthentication]     
    permission_classes=[IsAuthenticated]   


    def get(self,request):
        teachers=Teacher.objects.filter(is_approved=True)
        serializer=TeacherSerializer(teachers, many=True)
        return Response(serializer.data)
    


class AllStudentsListview(APIView):
    authentication_classes=[TokenAuthentication]     
    permission_classes=[IsAuthenticated]   


    def get(self,request):
        students=Student.objects.filter(is_approved=True)
        serializer=StudentSerializer(students, many=True)
        return Response(serializer.data)
    



class StudentProfileUpdateView(APIView):
    authentication_classes=[TokenAuthentication]     
    permission_classes=[IsAuthenticated]   


    def put(self,request):
        try:
            student=Student.objects.get(student_id=request.user)
            serializer=StudentSerializer(student,data=request.data,partial=True )
            if serializer.is_valid():
                serializer.save()
                return Response({"message": "student profile updated"})    
            return Response(serializer.errors,status=400)
        except Student.DoesNotExist:
            return Response({"error":"student not found"},status=404)
            


class TeacherProfileUpdateView(APIView):
    authentication_classes=[TokenAuthentication]     
    permission_classes=[IsAuthenticated]   
    parser_classes=[MultiPartParser,FormParser]


    def put(self,request):
        print("111111111111111111111111111")
        try:
            teacher=Teacher.objects.get(teacher_id=request.user)
            print(teacher)
        except Teacher.DoesNotExist:
            print("here in ")
            return Response({"error":"Teacher not found"},status=404)
        

        serializer=TeacherSerializer(teacher,data=request.data,partial=True)
        print(serializer)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors,status=400)
                        