import Image from "next/image";
import Link from "next/link";

const UserCard = ({
  name,
  id,
  visibility,
  image,
}: {
  name: string;
  id: string;
  visibility: boolean;
  image: string | null;
}) => {
  return (
    <div>
      {image && <Image src={image} alt={name} width={100} height={100} />}
      <h3>
        {visibility ? <Link href={`/user/${id}`}>{name}</Link> : <>{name}</>}
      </h3>
    </div>
  );
};

export default UserCard;
