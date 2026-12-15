import re
from collections import Counter


# Задача 1
def count_vowels(s: str) -> int:
    vowels = set("aeiouyаеёиоуыэюяAEIOUYАЕЁИОУЫЭЮЯ")
    return sum(1 for ch in s if ch in vowels)


# Задача 2
def find_common_elements(a: list, b: list) -> list:
    b_set = set(b)
    seen = set()
    result = []
    for x in a:
        if x in b_set and x not in seen:
            seen.add(x)
            result.append(x)
    return result


# Задача 3
def is_prime(n: int) -> bool:
    if not isinstance(n, int) or n < 2:
        return False
    if n in (2, 3):
        return True
    if n % 2 == 0:
        return False
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True


# Задача 4
def is_pangram(s: str) -> bool:
    letters = set(ch.lower() for ch in s if ch.isalpha())
    return set("abcdefghijklmnopqrstuvwxyz").issubset(letters)


# Задача 5
def group_by_length(words: list) -> dict:
    result = {}
    for w in words:
        result.setdefault(len(w), []).append(w)
    return result


# Задача 6
def compress_string(s: str) -> str:
    if not s:
        return s
    compressed = []
    count = 1
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            count += 1
        else:
            compressed.append(f"{s[i - 1]}{count}")
            count = 1
    compressed.append(f"{s[-1]}{count}")
    result = "".join(compressed)
    return result if len(result) < len(s) else s


# Задача 7
def is_strong_password(password: str) -> bool:
    if len(password) < 8:
        return False
    has_upper = any(c.isupper() for c in password)
    has_lower = any(c.islower() for c in password)
    has_digit = any(c.isdigit() for c in password)
    has_special = any(c in "!@#$%^&*" for c in password)
    return has_upper and has_lower and has_digit and has_special


# Задача 8
def flatten_list(lst: list) -> list:
    result = []
    for item in lst:
        if isinstance(item, list):
            result.extend(flatten_list(item))
        else:
            result.append(item)
    return result


# Задача 9
def word_frequency(text: str) -> dict:
    if not text:
        return {}
    words = re.findall(r"[A-Za-zА-Яа-яЁё0-9]+", text.lower())
    return dict(Counter(words))


# Задача 10
def divide_elements(numbers: list, divisor) -> list:
    if divisor == 0:
        raise ValueError("Делитель не может быть равен нулю")
    return [x / divisor for x in numbers]