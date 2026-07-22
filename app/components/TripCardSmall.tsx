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
}

const TripCardSmall = ({
  title,
  startDate,
  endDate,
  id,
  ownerName,
  ownerImage,
  ownerId,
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
      <button>
        <Link href={`/trips/${id}`}>View Trip</Link>
      </button>
    </div>
  );
};

export default TripCardSmall;
