"use client";
import type Block from "@/types/block";
import TextBlock from "../blocks/TextBlock";
import LocationBlock from "../blocks/LocationBlock";
import BudgetBlock from "../blocks/BudgetBlock";
import { v4 as uuid } from "uuid";
import ImageBlock from "../blocks/ImageBlock";

interface DayEditorProps {
  dayId: string;
  blocks: Block[];
  handleDeleteDay(): void;
  handleBlockChange(id: string, blocks: Block[]): void;
}

const DayEditor = ({
  blocks,
  dayId,
  handleDeleteDay,
  handleBlockChange,
}: DayEditorProps) => {
  const handleAddBlock = (type: "text" | "location" | "budget" | "image") => {
    const newBlock = {
      clientId: uuid(),
      order: blocks.length,
    };
    switch (type) {
      case "text":
        handleBlockChange(dayId, [
          ...blocks,
          { ...newBlock, type, content: "" },
        ]);
        break;
      case "location":
        handleBlockChange(dayId, [
          ...blocks,
          {
            ...newBlock,
            type,
            name: "",
            lat: 0,
            lng: 0,
          },
        ]);
        break;
      case "budget":
        handleBlockChange(dayId, [
          ...blocks,
          {
            ...newBlock,
            type,
            category: "",
            amount: 0,
            currency: "USD",
          },
        ]);
        break;
      case "image":
        handleBlockChange(dayId, [
          ...blocks,
          {
            ...newBlock,
            type,
            images: [],
          },
        ]);
    }
  };
  const handleDelete = (id: string) => {
    handleBlockChange(
      dayId,
      blocks
        .filter((b) => b.clientId !== id)
        .map((b, i) => ({ ...b, order: i })),
    );
  };
  const onBlockChange = <T extends Block>(id: string, changes: Partial<T>) => {
    handleBlockChange(
      dayId,
      blocks.map((block) =>
        block.clientId === id ? { ...block, ...changes } : block,
      ),
    );
  };
  return (
    <div>
      <div>
        <button onClick={handleDeleteDay}>Delete Day Content</button>
      </div>
      <button onClick={() => handleAddBlock("text")}>Add text block</button>
      <button onClick={() => handleAddBlock("location")}>
        Add location block
      </button>
      <button onClick={() => handleAddBlock("budget")}>Add budget block</button>
      <button onClick={() => handleAddBlock("image")}>Add image block</button>

      {blocks.map((block) => {
        switch (block.type) {
          case "text":
            return (
              <TextBlock
                key={block.clientId}
                {...block}
                handleDelete={() => handleDelete(block.clientId)}
                handleChange={onBlockChange}
              />
            );
          case "location":
            return (
              <LocationBlock
                key={block.clientId}
                {...block}
                handleDelete={() => handleDelete(block.clientId)}
                handleChange={onBlockChange}
              />
            );
          case "budget":
            return (
              <BudgetBlock
                key={block.clientId}
                {...block}
                handleDelete={() => handleDelete(block.clientId)}
                handleChange={onBlockChange}
              />
            );
          case "image":
            return (
              <ImageBlock
                key={block.clientId}
                {...block}
                handleDelete={() => handleDelete(block.clientId)}
                handleChange={onBlockChange}
              />
            );
        }
      })}
    </div>
  );
};

export default DayEditor;
