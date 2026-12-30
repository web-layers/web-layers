function analyzeValues(obj) {
  const values = Object.values(obj);
  let numbers = 0;
  let strings = 0;

  for (const value of values) {
    if (typeof value === "number") {
      numbers += 1;
    } else if (typeof value === "string") {
      strings += 1;
    }
  }

  return {
    total: values.length,
    numbers: numbers,
    strings: strings,
  };
}