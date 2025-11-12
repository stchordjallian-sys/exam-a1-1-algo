function isUsernameValid(username) {
	const forbiddenUsernames = ["admin", "root", "sys"];
	if (
		username.length >= 4 &&
		!forbiddenUsernames.includes(username.toLowerCase()) &&
		username === username.trim()
	) {
		return true;
	} else {
		return false;
	}
}

isUsernameValid(""); // false
isUsernameValid("Matsara"); // true
isUsernameValid("root"); // false
isUsernameValid("Dan"); // false
isUsernameValid("John"); // true
isUsernameValid(" Wiliam"); // false
