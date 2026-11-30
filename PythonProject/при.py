#создать фитнестрекер пользователь вводит еду которую ел и кол во колорий и вводи упражнения и кол во колорий котоый потратил
#с помощьюдекаратора выводим сообщние о том столько еще надо потрать калорий если больше 2500 наели надо  показать сколько надоо потратить и вс ев файл итоги
def log_to_file(filename):
    def decorator(func):
        def wrapper(*args, **kwargs):
            result = func(*args, **kwargs)
            with open(filename, "a", encoding="utf-8") as f:
                f.write(f"{func.__name__} | {args} | {result}\n")
            return result

        return wrapper

    return decorator

def decorator(func):
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        print("Еще надо потратить калорий: ", result )
        return result
    return wrapper
def dif ()



food = {}
sports= {}
kkd = 2500
def add_food(meal, kk):
    meal = input("Введите название еды")
    kk = int.input("Введите калорийность еды")
    food[meal] = kk


def add_sport(sport, kk):
    sport = input("Введите название активности ")
    kk = int.input("Введите потраченные калории")
    sports[sport] = kk


def main():
    print("Фитнесс-трекер")
    print("1. Добавить еду и ее калории ")
    print("2. Добавить активность и соженные калории ")
    print("3.Выход ")
    while True :
        choice = int.input("Введите номер операции: ")
        if choice == 1:
            pass
        elif choice ==2:
            pass

