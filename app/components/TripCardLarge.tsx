import { DayDTO } from "@/types/day";
import Image from "next/image";
import Link from "next/link";

interface TripCardProps {
  title: string;
  startDate: string;
  endDate: string | null;
  id: string;
  ownerName: string;
  ownerImage: string;
  ownerId: string;
  days: DayDTO[];
}

const TripCardLarge = ({
  title,
  startDate,
  endDate,
  id,
  ownerName,
  ownerImage,
  ownerId,
  days,
}: TripCardProps) => {
  return (
    <div>
      <h3>{title}</h3>
      <p>
        <Link href={`/user/${ownerId}`}>
          {ownerImage && (
            <Image
              src={ownerImage}
              alt={ownerName}
              width={30}
              height={30}
              loading="lazy"
            />
          )}
          {ownerName}
        </Link>
      </p>
      <p>
        {startDate}
        {endDate && <>&nbsp;-&nbsp;{endDate}</>}
      </p>
      <p>{days.length} Days</p>
      <button>
        <Link href={`/trips/${id}`}>View Trip</Link>
      </button>
    </div>
  );
};

export default TripCardLarge;
