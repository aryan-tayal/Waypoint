const BudgetBlock = () => {
  return (
    <div>
      <h3>Budget</h3>
      <div>
        <label htmlFor="category">Category</label>
        <input type="text" id="category" />
      </div>
      <div>
        <label htmlFor="amount">Amount</label>
        <input type="number" min={0} id="amount" />
      </div>
      <div>
        <label htmlFor="currency">Currency</label>
        <input type="text" id="currency" />
      </div>
    </div>
  );
};

export default BudgetBlock;
