"use client";
import type Block from "@/types/block";

interface TextBlockProps {
  handleDelete(): void;
  handleChange: <T extends Block>(id: string, changes: Partial<T>) => void;
  clientId: string;
  content: string;
}

const TextBlock = ({
  handleDelete,
  handleChange,
  clientId,
  content,
}: TextBlockProps) => {
  const onChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "content",
  ) => {
    handleChange(clientId, {
      [field]: e.target.value,
    });
  };
  return (
    <div>
      <h3>Text Block</h3>
      <input
        type="textarea"
        placeholder="Text block"
        value={content}
        onChange={(e) => onChange(e, "content")}
      />
      <div>
        <button onClick={() => handleDelete()}>Delete</button>
      </div>
    </div>
  );
};

export default TextBlock;
