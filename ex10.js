function sumArray(arr) {
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		sum += arr[i];
	}
	console.log(sum);
}

sumArray([]); // 0;
sumArray([1, 2, 3]); // 6;
sumArray([-1, 0, 1]); // 0;
sumArray([-10, 100, 1, 4, 5]); // 100;
