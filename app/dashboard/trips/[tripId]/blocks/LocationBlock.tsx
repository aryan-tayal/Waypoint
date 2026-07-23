"use client";
import type Block from "@/types/block";

interface LocationBlockProps {
  handleDelete(): void;
  handleChange: <T extends Block>(id: string, changes: Partial<T>) => void;
  clientId: string;
  name: string;
  lat: number;
  lng: number;
}

const LocationBlock = ({
  name,
  lat,
  lng,
  clientId,
  handleChange,
  handleDelete,
}: LocationBlockProps) => {
  const onChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "name" | "lat" | "lng",
  ) => {
    handleChange(clientId, {
      [field]: field !== "name" ? Number(e.target.value) : e.target.value,
    } as Partial<Block>);
  };
  return (
    <div>
      <h3>Location Block</h3>
      <div>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => onChange(e, "name")}
        />
      </div>
      <div>
        <label htmlFor="lat">Latitude</label>
        <input
          type="number"
          id="lat"
          value={lat}
          onChange={(e) => onChange(e, "lat")}
        />
      </div>
      <div>
        <label htmlFor="lng">Longitude</label>
        <input
          type="number"
          id="lng"
          value={lng}
          onChange={(e) => onChange(e, "lng")}
        />
      </div>
      <div>
        <button onClick={() => handleDelete()}>Delete</button>
      </div>
    </div>
  );
};

export default LocationBlock;
