from django.shortcuts import render
from studApp.serializer import StudentSerializer
from rest_framework.viewsets import ModelViewSet
from studApp.models import Student
# Create your views here.

class StudentView(ModelViewSet):
    serializer_class=StudentSerializer
    queryset=Student.objects.all()
