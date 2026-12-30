function replaceAt(arr, index, value) {
  const copy = arr.slice();

  if (index >= 0 && index < copy.length) {
    copy[index] = value;
  }

  return copy;
}