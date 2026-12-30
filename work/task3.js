function isSameDay(dateStr1, dateStr2) {
  const date1 = new Date(dateStr1);
  const date2 = new Date(dateStr2);
  let res = date1.getTime() === date2.getTime();
  return res;
}