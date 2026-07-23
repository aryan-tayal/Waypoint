"use client";
import type Block from "@/types/block";

interface BudgetBlockProps {
  handleDelete(): void;
  handleChange: <T extends Block>(id: string, changes: Partial<T>) => void;
  clientId: string;
  amount: number;
  category: string;
  currency: string;
}

const BudgetBlock = ({
  handleDelete,
  handleChange,
  clientId,
  category,
  amount,
  currency,
}: BudgetBlockProps) => {
  const onChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "amount" | "category" | "currency",
  ) => {
    handleChange(clientId, {
      [field]: field === "amount" ? Number(e.target.value) : e.target.value,
    } as Partial<Block>);
  };
  return (
    <div>
      <h3>Budget</h3>
      <div>
        <label htmlFor="category">Category</label>
        <input
          type="text"
          id="category"
          value={category}
          onChange={(e) => onChange(e, "category")}
        />
      </div>
      <div>
        <label htmlFor="amount">Amount</label>
        <input
          type="number"
          min={0}
          id="amount"
          value={amount}
          onChange={(e) => onChange(e, "amount")}
        />
      </div>
      <div>
        <label htmlFor="currency">Currency</label>
        <input
          type="text"
          id="currency"
          value={currency}
          onChange={(e) => onChange(e, "currency")}
        />
      </div>
      <div>
        <button onClick={() => handleDelete()}>Delete</button>
      </div>
    </div>
  );
};

export default BudgetBlock;
