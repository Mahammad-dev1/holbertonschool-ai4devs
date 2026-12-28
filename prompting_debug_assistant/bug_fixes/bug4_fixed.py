def get_average_grade(students):
    total = 0
    count = 0

    for student in students:
        grade = student.get("grade")
        if grade is not None:
            total += grade
            count += 1

    return total / count if count > 0 else 0


if __name__ == "__main__":
    roster = [
        {"name": "Ali", "grade": 85},
        {"name": "Aylin", "grade": None},
        {"name": "Murad", "grade": 90},
    ]

    result = get_average_grade(roster)
    print("Class average:", result)

    assert result == 87.5
    assert get_average_grade([]) == 0
    assert get_average_grade([{"name": "Nigar", "grade": None}]) == 0
    assert get_average_grade([{"name": "Tural", "grade": 0}, {"name": "Lala", "grade": 100}]) == 50.0
    print("All bug4 tests passed!")
