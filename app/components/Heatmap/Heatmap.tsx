const Heatmap = () => {
  const today = new Date();
  const upto = new Date(today.setFullYear(today.getFullYear() - 1));
  console.log(upto, today);
  return <div>Heatmap</div>;
};

export default Heatmap;
