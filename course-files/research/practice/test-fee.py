"""Independent practice tests. Run python test-fee.py."""
import unittest


def original(pages):
    return 0 if pages <= 10 else 2 * pages


def charge(pages):
    if type(pages) is not int or pages < 0:
        raise ValueError("Expected a nonnegative integer")
    return 2 * max(0, pages - 10)


class Charges(unittest.TestCase):
    def test_original_failure(self):
        self.assertEqual(original(11), 22)
        self.assertNotEqual(original(11), 2)

    def test_boundary(self):
        for pages, expected in [(0, 0), (10, 0), (11, 2), (20, 20)]:
            self.assertEqual(charge(pages), expected)

    def test_invalid(self):
        for pages in [-1, 1.5, True]:
            with self.assertRaises(ValueError):
                charge(pages)

    def test_marginal_fee(self):
        for pages in range(11, 100):
            self.assertEqual(charge(pages + 1) - charge(pages), 2)


if __name__ == "__main__":
    unittest.main()
