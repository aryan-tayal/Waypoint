"use client";

interface TextBlockProps {
  handleDelete(): void;
}

const TextBlock = ({ handleDelete }: TextBlockProps) => {
  return (
    <div>
      <h3>Text Block</h3>
      <input type="textarea" placeholder="Text block" />
      <div>
        <button onClick={() => handleDelete()}>Delete</button>
      </div>
    </div>
  );
};

export default TextBlock;
