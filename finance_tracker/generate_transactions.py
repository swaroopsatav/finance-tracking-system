import csv
import random
from datetime import datetime, timedelta

# Config
rows = 1000

# 🔥 Use today's date as max limit
today = datetime.today()

# 🔥 Set how far back you want (e.g., last 120 days)
start_date = today - timedelta(days=120)

categories = [
    "salary", "freelance", "bonus", "investment",
    "food", "transport", "shopping", "utilities",
    "groceries", "entertainment"
]

types = ["income", "expense"]

def random_date():
    # ✅ Only between start_date and today
    delta_days = (today - start_date).days
    random_days = random.randint(0, delta_days)
    return (start_date + timedelta(days=random_days)).strftime("%Y-%m-%d")

def random_amount(type_):
    if type_ == "income":
        return round(random.uniform(2000, 80000), 2)
    return round(random.uniform(100, 5000), 2)

# Generate CSV
with open("transactions_1000.csv", "w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(["amount", "category", "type", "date"])

    for _ in range(rows):
        t_type = random.choice(types)
        category = random.choice(categories)

        writer.writerow([
            random_amount(t_type),
            category,
            t_type,
            random_date()
        ])

print("✅ transactions_1000.csv generated successfully!")