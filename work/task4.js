function applyToEach(arr, predicate) {
  const result = [ ];

  for (const item of arr) {
    const newValue = predicate(item);
    result.push(newValue);
  }

  return result;
}

function double(x) {
  return x * 2;
}