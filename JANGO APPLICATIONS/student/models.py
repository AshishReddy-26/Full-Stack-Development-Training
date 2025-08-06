from django.db import models

class Student(models.Model):
    image = models.ImageField(upload_to='student_images/', blank=True, null=True)  # <-- Newly added
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    age = models.IntegerField()
    email = models.EmailField(unique=True, max_length=50)
    branch = models.CharField(max_length=50)
    phone = models.CharField(max_length=12, blank=True, null=True)
    dob = models.DateField(blank=True, null=True)
    grades = models.CharField(max_length=10, null=True, blank=True)
    createdAt = models.DateTimeField(auto_now_add=True)
    updatedAt = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"
