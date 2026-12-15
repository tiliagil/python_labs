import pytest
from tasks import (
    is_pangram,
    group_by_length,
    is_strong_password,
    flatten_list,
    word_frequency,
    divide_elements,
)


# Задача 4
@pytest.mark.parametrize("s,expected", [
    ("The quick brown fox jumps over the lazy dog", True),
    ("The quick brown fox jumps over the lazy do", False),
    ("", False),
    ("!!!123", False),
])
def test_is_pangram(s, expected):
    assert is_pangram(s) is expected


# Задача 5
def test_group_by_length_different():
    assert group_by_length(["a", "bb", "cc", "d"]) == {1: ["a", "d"], 2: ["bb", "cc"]}


def test_group_by_length_same():
    assert group_by_length(["aa", "bb"]) == {2: ["aa", "bb"]}


def test_group_by_length_empty():
    assert group_by_length([]) == {}


def test_group_by_length_empty_strings():
    assert group_by_length(["", "a", ""]) == {0: ["", ""], 1: ["a"]}


# Задача 7
@pytest.mark.parametrize("pwd,expected", [
    ("Abcdef1!", True),
    ("Abc1!", False),          # слишком короткий
    ("abcdefg1!", False),      # нет заглавных
    ("ABCDEFG1!", False),      # нет строчных
    ("Abcdefgh!", False),      # нет цифр
    ("Abcdefg1", False),       # нет спецсимвола
])
def test_is_strong_password(pwd, expected):
    assert is_strong_password(pwd) is expected


# Задача 8
@pytest.mark.parametrize("lst,expected", [
    ([1, 2, 3], [1, 2, 3]),
    ([1, [2, [3, 4], 5], 6], [1, 2, 3, 4, 5, 6]),
    ([1, [], 2, [[]], 3], [1, 2, 3]),
    ([], []),
])
def test_flatten_list(lst, expected):
    assert flatten_list(lst) == expected


# Задача 9
@pytest.fixture
def sample_text():
    return "Hello, world! Hello... World?"


def test_word_frequency_case(sample_text):
    assert word_frequency(sample_text) == {"hello": 2, "world": 2}


def test_word_frequency_empty():
    assert word_frequency("") == {}


def test_word_frequency_punctuation():
    assert word_frequency("Cat, cat! CAT.") == {"cat": 3}


# Задача 10
def test_divide_elements_positive():
    assert divide_elements([10, 20], 2) == [5.0, 10.0]


def test_divide_elements_negative_fraction():
    assert divide_elements([-3, 1.5], 2) == [-1.5, 0.75]


def test_divide_by_zero():
    with pytest.raises(ValueError):
        divide_elements([1, 2], 0)