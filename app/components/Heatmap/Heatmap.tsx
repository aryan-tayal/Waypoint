const Heatmap = ({ createdAt }: { createdAt: string }) => {
  const today = new Date();
  const upto =
    new Date(today.setFullYear(today.getFullYear() - 1)) > new Date(createdAt)
      ? new Date(today.setFullYear(today.getFullYear() - 1))
      : new Date(createdAt);
  console.log(upto, today);
  return <div>Heatmap</div>;
};

export default Heatmap;
