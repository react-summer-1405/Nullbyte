const convertDate = (date) => {
  const newDate = new Date(date);
  var dateFormat = Intl.DateTimeFormat("fa").format(newDate);

  console.log(dateFormat);
  return dateFormat;
};
export default convertDate;
