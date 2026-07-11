"use client";

interface LocationBlockProps {
  handleDelete(): void;
}

const LocationBlock = ({ handleDelete }: LocationBlockProps) => {
  return (
    <div>
      <h3>Location Block</h3>
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" />
      </div>
      <div>
        <label htmlFor="lat">Latitude</label>
        <input type="number" id="lat" />
      </div>
      <div>
        <label htmlFor="lat">Longitude</label>
        <input type="number" id="long" />
      </div>
      <div>
        <button onClick={() => handleDelete()}>Delete</button>
      </div>
    </div>
  );
};

export default LocationBlock;
