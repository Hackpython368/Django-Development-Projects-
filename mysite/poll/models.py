from django.db import models

# Create your models here.

class Question(models.Model):

    question = models.CharField(max_length=200)
    publish_date = models.DateField(auto_now_add=True)
    choiseA = models.CharField(max_length=50)
    choiseB = models.CharField(max_length=50)
    choiseC = models.CharField(max_length=50)
    choiseD = models.CharField(max_length=50)

    