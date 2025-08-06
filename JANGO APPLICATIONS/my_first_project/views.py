from django.http import HttpResponse
from django.shortcuts import render
from student.models import Student
from django.db.models import Q
from .forms import Contatct_form
def home(request):
    # return HttpResponse("<h1>Welcome to django</h1>")
    #student=Student.objects.filter(first_name="Ashish",age__lte=20)
    student=Student.objects.filter(Q(first_name="Ashish")|Q(age__lte=20))
    return render(request,"home.html",{'s':student})
def about(request):
    # return HttpResponse("About Us")
    return render(request,"about.html")
def contact(request):
    # return HttpResponse("Contact Us")
    forms=Contatct_form()
    return render(request,"contact.html",{'forms':forms})