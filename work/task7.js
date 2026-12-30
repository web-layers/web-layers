function daysBetween(dateStr1, dateStr2) {
  const msInDay = 86400000;
  const date1 = new Date(dateStr1);
  const date2 = new Date(dateStr2);
  const date1InMillisecond = date1.getTime();
  const date2InMillisecond = Date.parse(date2);
  let res = Math.abs(date1InMillisecond - date2InMillisecond) / msInDay;
  return res;
}