import Image from "next/image";

const CoverLarge = ({ src }: { src: string }) => {
  return (
    <div>
      <Image src={src} width="150" height="150" alt="Cover image" />
    </div>
  );
};

export default CoverLarge;
