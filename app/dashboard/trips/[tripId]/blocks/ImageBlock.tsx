"use client";
import type Block from "@/types/block";

interface ImageBlockProps {
  handleDelete(): void;
  handleChange: <T extends Block>(id: string, changes: Partial<T>) => void;
  clientId: string;
  images: string[];
}

const BudgetBlock = ({
  handleDelete,
  handleChange,
  clientId,
  images,
}: ImageBlockProps) => {
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // handleChange(clientId, {
    //   [field]: field === "amount" ? Number(e.target.value) : e.target.value,
    // } as Partial<Block>);
  };
  return (
    <form>
      <h3>Add Images</h3>
      <div>
        <label htmlFor="images">Upload Images</label>
        <input
          type="file"
          id="images"
          multiple
          onChange={(e) => onChange(e)}
          accept="image/jpeg,image/png,image/webp"
        />
      </div>
      <div>
        <button onClick={() => handleDelete()}>Delete</button>
      </div>
    </form>
  );
};

export default BudgetBlock;
