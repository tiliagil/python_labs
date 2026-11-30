def log_to_file(filename):
    def decorator(func):
        def wrapper(*args, **kwargs):
            result = func(*args, **kwargs)
            with open(filename, "a", encoding="utf-8") as f:
                f.write(f"{result}\n")
            return result
        return wrapper
    return decorator


eaten = {}
burned = {}
base = 2500


@log_to_file("fitness.txt")
def add_food(name, calories):
    if name in eaten:
        eaten[name] += calories
    else:
        eaten[name] = calories
    total = sum(eaten.values())
    return f"Съедено: {name} ({calories} ккал). Всего: {total} ккал"


@log_to_file("fitness.txt")
def add_exercise(name, calories):
    if name in burned:
        burned[name] += calories
    else:
        burned[name] = calories
    total = sum(burned.values())
    return f"Потрачено: {name} ({calories} ккал). Всего: {total} ккал"


@log_to_file("fitness.txt")
def report_day():
    total_eaten = sum(eaten.values())
    total_burned = sum(burned.values())
    balance = total_eaten - total_burned

    lines = [f"Итоги: съедено {total_eaten}, потрачено {total_burned}, баланс {balance}"]
    if balance > base:
        lines.append(f"Перебор на {balance - base} ккал")
    elif balance > 0:
        lines.append(f"В норме (осталось {base - balance} ккал)")
    else:
        lines.append(" потратили больше, чем съели")

    return "\n".join(lines)


@log_to_file("fitness.txt")
def save_all_food():
    lines = ["Еда:"]
    for name, calories in eaten.items():
        lines.append(f"{name}: {calories} ккал")
    lines.append(f"Итого: {sum(eaten.values())} ккал")
    return "\n".join(lines)


def menu():
    while True:
        print("\n1. Еда\n2. Упражнение\n3. Итоги\n4. Вся еда\n0. Выход")
        choice = input("Действие: ").strip()

        if choice == "1":
            name = input("Еда: ").strip()
            calories = int(input("Калории: ").strip())
            print(add_food(name, calories))
        elif choice == "2":
            name = input("Упражнение: ").strip()
            calories = int(input("Калории: ").strip())
            print(add_exercise(name, calories))
        elif choice == "3":
            print(report_day())
        elif choice == "4":
            print(save_all_food())
        elif choice == "0":
            break
        else:
            print("Нет такого пункта")


if __name__ == "__main__":
    menu()