function dateToSeconds(days, hours, minutes, seconds) {
	const totalSeconds =
		days * 86400 + // 1 day = 86400 seconds
		hours * 3600 + // 1 hour = 3600 seconds
		minutes * 60 + // 1 minute = 60 seconds
		seconds;
	console.log(totalSeconds);
}

dateToSeconds(0, 1, 3, 2); // 3782
dateToSeconds(1, 68, 2, 87); // 86795
