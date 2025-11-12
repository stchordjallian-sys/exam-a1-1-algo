function isBetween(a, b) {
	if (a <= b && b <= 10) {
		return true;
	}
}

isBetween(1, 3, 4); // false
isBetween(0, 0, 10); // true
isBetween(-2, -4, -2); // true
