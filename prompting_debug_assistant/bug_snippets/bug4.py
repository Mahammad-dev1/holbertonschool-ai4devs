def get_average_grade(students):
    total = 0
    count = 0

    for student in students:
        grade = student.get("grade")
        total += grade
        count += 1

    return total / count


roster = [
    {"name": "Ali", "grade": 85},
    {"name": "Aylin", "grade": None},
    {"name": "Murad", "grade": 90},
]

print("Class average:", get_average_grade(roster))
