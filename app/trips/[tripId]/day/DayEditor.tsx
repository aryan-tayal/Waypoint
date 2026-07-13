"use client";
import { useState } from "react";
import type Block from "@/types/block";
import TextBlock from "../blocks/TextBlock";
import LocationBlock from "../blocks/LocationBlock";
import BudgetBlock from "../blocks/BudgetBlock";
import { v4 as uuid } from "uuid";

interface DayEditorProps {
  number: number;
  date: string;
  handleDayDelete(): void;
}

const DayEditor = ({ number, date, handleDayDelete }: DayEditorProps) => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const handleAddBlock = (type: "text" | "location" | "budget") => {
    const newBlock = {
      clientId: uuid(),
      order: blocks.length,
    };
    switch (type) {
      case "text":
        setBlocks((prev) => [...prev, { ...newBlock, type, content: "" }]);
        break;
      case "location":
        setBlocks((prev) => [
          ...prev,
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
        setBlocks((prev) => [
          ...prev,
          {
            ...newBlock,
            type,
            category: "",
            amount: 0,
            currency: "USD",
          },
        ]);
        break;
    }
  };
  const handleDelete = (id: string) => {
    setBlocks((prev) =>
      prev.filter((b) => b.clientId !== id).map((b, i) => ({ ...b, order: i })),
    );
  };
  const handleBlockChange = <T extends Block>(
    id: string,
    changes: Partial<T>,
  ) => {
    setBlocks((prev) =>
      prev.map((block) =>
        block.clientId === id ? { ...block, ...changes } : block,
      ),
    );
  };
  return (
    <div>
      <h2>Day #{number}</h2>
      <h3>{date}</h3>
      <button onClick={handleDayDelete}>Delete Day</button>
      <button onClick={() => handleAddBlock("text")}>Add text block</button>
      <button onClick={() => handleAddBlock("location")}>
        Add location block
      </button>
      <button onClick={() => handleAddBlock("budget")}>Add budget block</button>

      {blocks.map((block) => {
        switch (block.type) {
          case "text":
            return (
              <TextBlock
                key={block.clientId}
                {...block}
                handleDelete={() => handleDelete(block.clientId)}
                handleChange={handleBlockChange}
              />
            );
          case "location":
            return (
              <LocationBlock
                key={block.clientId}
                {...block}
                handleDelete={() => handleDelete(block.clientId)}
                handleChange={handleBlockChange}
              />
            );
          case "budget":
            return (
              <BudgetBlock
                key={block.clientId}
                {...block}
                handleDelete={() => handleDelete(block.clientId)}
                handleChange={handleBlockChange}
              />
            );
        }
      })}
      <button>Save Day</button>
    </div>
  );
};

export default DayEditor;
