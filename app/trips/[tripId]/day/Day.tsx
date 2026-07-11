"use client";
import { useState } from "react";
import type Block from "@/types/block";
import TextBlock from "../blocks/TextBlock";
import LocationBlock from "../blocks/LocationBlock";
import BudgetBlock from "../blocks/BudgetBlock";
import { v4 as uuid } from "uuid";

interface DayProps {
  number: number;
}

const Day = ({ number }: DayProps) => {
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
            lat: NaN,
            lng: NaN,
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
  return (
    <div>
      <h2>Day #{number}</h2>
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
                handleDelete={() => handleDelete(block.clientId)}
              />
            );
          case "location":
            return (
              <LocationBlock
                key={block.clientId}
                handleDelete={() => handleDelete(block.clientId)}
              />
            );
          case "budget":
            return (
              <BudgetBlock
                key={block.clientId}
                handleDelete={() => handleDelete(block.clientId)}
              />
            );
        }
      })}
    </div>
  );
};

export default Day;
