import React from "react";

const CalenderDay = ({ date }: { date: Date }) => {
  return <div>{date.toDateString()}</div>;
};

export default CalenderDay;
