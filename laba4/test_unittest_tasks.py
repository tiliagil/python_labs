import unittest
from tasks import (
    count_vowels,
    find_common_elements,
    is_prime,
    compress_string,
)


class TestCountVowels(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(count_vowels(""), 0)

    def test_no_vowels(self):
        self.assertEqual(count_vowels("rhythm"), 0)

    def test_mixed_case(self):
        self.assertEqual(count_vowels("Hello World"), 3)

    def test_russian(self):
        self.assertEqual(count_vowels("Привет"), 2)

    def test_digits_and_punctuation(self):
        self.assertEqual(count_vowels("123!@# aeiou"), 5)


class TestFindCommonElements(unittest.TestCase):
    def test_common(self):
        self.assertEqual(find_common_elements([1, 2, 3], [2, 3, 4]), [2, 3])

    def test_no_common(self):
        self.assertEqual(find_common_elements([1, 2], [3, 4]), [])

    def test_empty(self):
        self.assertEqual(find_common_elements([], [1, 2]), [])
        self.assertEqual(find_common_elements([1, 2], []), [])

    def test_duplicates(self):
        self.assertEqual(find_common_elements([1, 1, 2], [1, 2, 2]), [1, 2])


class TestIsPrime(unittest.TestCase):
    def test_negative_zero_one(self):
        self.assertFalse(is_prime(-5))
        self.assertFalse(is_prime(0))
        self.assertFalse(is_prime(1))

    def test_composite(self):
        self.assertFalse(is_prime(4))
        self.assertFalse(is_prime(100))

    def test_primes(self):
        self.assertTrue(is_prime(2))
        self.assertTrue(is_prime(3))
        self.assertTrue(is_prime(17))

    def test_big_prime(self):
        self.assertTrue(is_prime(104729))


class TestCompressString(unittest.TestCase):
    def test_long_repeats(self):
        self.assertEqual(compress_string("aabcccccaaa"), "a2b1c5a3")

    def test_no_repeats(self):
        self.assertEqual(compress_string("abcdef"), "abcdef")

    def test_single_char(self):
        self.assertEqual(compress_string("a"), "a")

    def test_empty(self):
        self.assertEqual(compress_string(""), "")


if __name__ == "__main__":
    unittest.main()