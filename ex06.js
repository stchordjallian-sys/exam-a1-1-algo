function rankUpElo(level, isWin) {
	let eloChange;
	if (isWin) {
		eloChange = 0.12 * (25 - level);
	} else {
		eloChange = -0.15 * level;
	}
	const newElo = level + eloChange;
	console.log(newElo);
}

rankUpElo(10, false); // 7.5
rankUpElo(5, true); // 0.6
