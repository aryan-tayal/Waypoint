const LocationBlock = () => {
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
    </div>
  );
};

export default LocationBlock;
