from django.shortcuts import render

def homepage(request):
    context={
        'name':'Ashish reddy',
        'location':'Hyderabad',
        'list':['html','css','javascript','react js']
    }
    return render(request,'homepage.html',context)
def about(request):
    return render(request,'about.html')
def contact(request):
    return render(request,'contact.html')
