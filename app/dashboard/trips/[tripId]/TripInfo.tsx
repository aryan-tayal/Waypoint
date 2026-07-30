interface TripInfoProps {
  id: string;
  title: string;
  startDate: string;
  endDate: string | null;
  isPublic: boolean;
}

const TripInfo = ({ id, title, endDate, startDate }: TripInfoProps) => {
  return (
    <div>
      Trip # {id}
      <h1>
        <input type="text" readOnly value={title} />
      </h1>
      <span>
        {startDate} {endDate && ` - ${endDate}`}
      </span>
      <span>{endDate ? "Completed" : "Ongoing"}</span>
    </div>
  );
};

export default TripInfo;
