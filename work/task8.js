function normalizeGroceryList(groceryList) {
  const parts = groceryList.split(",");

  const result = [];

  for (const part of parts) {
    const clean = part.trim();

    if (clean !== "") {
      result.push(clean);
    }
  }
  return result.join(";");
}