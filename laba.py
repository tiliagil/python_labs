#система управления
# умный дом базовый класс умные дивайсы название и есть защищенный атрибут включен
# иои выключен по умолчанию выключен методы включить выключить и метод который возвращает
# статус от этого класса классы наследники освещение отопление и
# какие доп методы и атрибуты наприммер уровень яркости  и получить
# статус если отопление доп целевая температура установит ьтемпературур
# и класс контроля который будет хранить список подключенных устрйоств метод
# добавить девайс метод выключитьь все и получить отчет все обьекты в
# каком стаутсе через пользовательскйи ввод добавляем девайсы


class Device:
    def __init__(self, name):
        self.name = name
        self._on = False

    def on(self):
        self._on = True

    def off(self):
        self._on = False

    def status(self):
        if self._on:
            return "включен"
        return "выключен"

    def __repr__(self):
        return f"{self.name} ({self.status()})"


class Light(Device):
    def __init__(self, name, level=100):
        super().__init__(name)
        if not 0 <= level <= 100:
            raise ValueError("Яркость от 0 до 100")
        self._level = level

    def set_level(self, value):
        if not 0 <= value <= 100:
            raise ValueError("Яркость от 0 до 100")
        self._level = value

    def status(self):
        return f"{super().status()}, яркость {self._level}%"


class Heat(Device):
    def __init__(self, name, temp=22):
        super().__init__(name)
        if temp < 0:
            raise ValueError("Температура не может быть отрицательной")
        self._temp = temp

    def set_temp(self, value):
        if value < 0:
            raise ValueError("Температура не может быть отрицательной")
        self._temp = value

    def status(self):
        return f"{super().status()}, температура {self._temp}°C"


class Control:
    def __init__(self):
        self.list = []

    def add(self, device):
        if not isinstance(device, Device):
            raise ValueError("Только устройства")
        self.list.append(device)

    def off_all(self):
        for d in self.list:
            d.off()

    def report(self):
        if not self.list:
            return "Нет устройств"
        text = ""
        for d in self.list:
            text += f"{d.name}: {d.status()}\n"
        return text


c = Control()

while True:
    cmd = input("Команда (свет/тепло/вкл/выкл/выкл_все/отчет/стоп): ")

    if cmd == "стоп":
        break

    try:
        if cmd == "свет":
            name = input("Имя: ")
            level = int(input("Яркость: "))
            c.add(Light(name, level))
            print("Лампа добавлена")

        elif cmd == "тепло":
            name = input("Имя: ")
            temp = int(input("Температура: "))
            c.add(Heat(name, temp))
            print("Отопление добавлено")

        elif cmd == "вкл":
            name = input("Имя: ")
            found = False
            for d in c.list:
                if d.name == name:
                    d.on()
                    found = True
                    break
            if not found:
                print("Устройство не найдено")

        elif cmd == "выкл":
            name = input("Имя: ")
            found = False
            for d in c.list:
                if d.name == name:
                    d.off()
                    found = True
                    break
            if not found:
                print("Устройство не найдено")

        elif cmd == "выкл_все":
            c.off_all()
            print("Все выключены")

        elif cmd == "отчет":
            print(c.report())

        else:
            print("Нет такой команды")

    except ValueError as e:
        print("Ошибка:", e)