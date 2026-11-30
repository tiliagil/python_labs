def log_to_fail(filename):
    def decorator(func):
        def wrapper(*args, **kwargs):
            result = func(*args, **kwargs)
            with open(filename, "a", encoding = "utf - 8") as f:
                f.write(result)
            return result
        return wrapper
    return decorator

exersices = {}
base = 1000

@log_to_fail("sport.txt")
def add_sport(name, calories):
    if name in exersices:
        exersices[name] += calories
    else:
        exersices[name] = calories

    total = sum(calories)
    left = total - base

    if left > 0:
        return f"Нужно больше тренироваться, осталось {calories} кк"
    else:
        return f"Вы выполнили норму "

@log_to_fail("sport.log")
def show_progress():
    total = sum(exersices.values())
    left = total - base

    lines = [f"Всего спалено: {total}"]
    if left > 0:
        lines.append(f"Осталось спалить {left }")
    else:
        lines.append(f"Вы спалили {total} и выполнили норму")

    return "\n".join(lines)

def menu():
    while True:
        print("\n=== ТРЕКЕР ВОДЫ ===")
        print("1. Добавить занятие ")
        print("2. Посмотреть прогресс")
        print("0. Выход")

        choice = int.input("Введите номер операции")
        if choice == "1":
            name = input("Что вы делали? ")
            amount = int(input("Сколько калорий спалили? "))
            print(add_sport(name, amount))

        elif choice == "2":
            print(show_progress())
        elif choice == "0" :
            print("Выход из программы ")
            break
        else :
            print("Такого пункта нет")

if __name__ == "__main__":
    menu()

