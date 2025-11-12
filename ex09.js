function execute(username, steps, operation) {
	const result = operation(username, steps);
	console.log(result);
}

function forward(username, steps) {
	return `${username} avance de ${steps}.`;
}

function backward(username, steps) {
	return `${username} recule de ${steps}.`;
}

execute("BenBest", 1, forward); // "BenBest avance de 1."
execute("KingStar", 10, backward); // "KingStar recule de 10."
