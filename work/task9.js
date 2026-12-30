function calculate(value1, value2, op) {
  let res = 0;
  switch (op) {
    case "add":
      res = value1 + value2;
      break;
    case "subtract":
      res = value1 - value2;
      break;
    case "multiply":
      res = value1 * value2;
      break;
    case "divide":
      if (value2 != 0) {
        res = value1 / value2;
      } else {
        return;
      }
      break;
    default:
      return "неизвестная операция";
  }
  return res;
}