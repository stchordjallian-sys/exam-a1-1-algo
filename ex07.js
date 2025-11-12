function gradeMe(grade) {
	if (grade < 0 || grade > 1) {
		console.log("NA");
	} else if (grade >= 0.7) {
		console.log("A2");
	} else if (grade >= 0.6) {
		console.log("A1");
	} else {
		console.log("EC");
	}
}

gradeMe(0.2); // "NA:
gradeMe(0.75); // "A2"
gradeMe(0.66); // "A1"
gradeMe(0.33); // "EC"
