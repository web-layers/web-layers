function calculateTotal(cart) {
    let sum = 0;
    for (const {price, quantity} of cart) {
        sum += price * quantity
    }
	return sum
}