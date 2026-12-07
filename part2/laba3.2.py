import numpy as np

rng = np.random.default_rng(42)

N_STUDENTS, N_SUBJECTS = 23, 5
subjects = ["Математика", "Физика", "Программирование", "История", "Английский"]


grades = rng.integers(2, 6, size=(N_STUDENTS, N_SUBJECTS))

print("Таблица оценок:\n", grades)

# Средний балл каждого студента
student_avg = grades.mean(axis=1)
best_student  = int(student_avg.argmax())
worst_student = int(student_avg.argmin())
print(f"Лучший студент #{best_student}: {student_avg[best_student]:.2f}")
print(f"Худший студент #{worst_student}: {student_avg[worst_student]:.2f}")


subject_avg = grades.mean(axis=0)
for s, a in zip(subjects, subject_avg):
    print(f"{s}: {a:.2f}")

easiest = subjects[int(subject_avg.argmax())]
hardest = subjects[int(subject_avg.argmin())]
print("Самый простой предмет:", easiest)
print("Самый сложный предмет:", hardest)


FUND = 50_000

weights = np.where(student_avg >= 3.5, student_avg, 0)
if weights.sum() == 0:
    weights = student_avg  # fallback
scholarship = (weights / weights.sum()) * FUND
scholarship = np.round(scholarship, 2)

print("\nСтипендии:")
for i, s in enumerate(scholarship):
    print(f"Студент {i:2d}: {s:8.2f} руб. (ср. балл {student_avg[i]:.2f})")
print("Сумма распределения:", scholarship.sum())