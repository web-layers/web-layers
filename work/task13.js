function getQuantityByName(cart) {
  const result = {};
  for (const { name, quantity } of cart) {
    const current = result[ name ] ?? 0;

    result[ name ] = current + quantity;
  }

  return result;
}