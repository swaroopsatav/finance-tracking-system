from django.urls import path
from .views import (
    SummaryView,
    CategoryBreakdownView,
    MonthlySummaryView, RecentActivityView
)

urlpatterns = [
    path('summary/', SummaryView.as_view()),
    path('category/', CategoryBreakdownView.as_view()),
    path('monthly/', MonthlySummaryView.as_view()),

    path('recent/', RecentActivityView.as_view()),
]