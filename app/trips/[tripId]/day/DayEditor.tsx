"use client";
import type Block from "@/types/block";
import TextBlock from "../blocks/TextBlock";
import LocationBlock from "../blocks/LocationBlock";
import BudgetBlock from "../blocks/BudgetBlock";
import { v4 as uuid } from "uuid";

interface DayEditorProps {
  number: number;
  date: string;
  dayId: string;
  blocks: Block[];
  handleDayDelete(): void;
  handleBlockChange(id: string, blocks: Block[]): void;
  handleDayDateChange(e: React.ChangeEvent, id: string): void;
  handleDuplicate(id: string): void;
}

const DayEditor = ({
  number,
  date,
  blocks,
  dayId,
  handleDayDelete,
  handleDuplicate,
  handleDayDateChange,
  handleBlockChange,
}: DayEditorProps) => {
  const dateInputValue = `${new Date(date).getFullYear()}-${new Date(date).getMonth() + 1 < 10 ? "0" : ""}${new Date(date).getMonth() + 1}-${new Date(date).getDate() < 10 ? "0" : ""}${new Date(date).getDate()}`;
  console.log(dateInputValue);
  const handleAddBlock = (type: "text" | "location" | "budget") => {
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
      <h2>Day #{number}</h2>
      <h3>{date}</h3>
      <div>
        <label htmlFor="dateChange">Change Date</label>
        <input
          type="date"
          id="dateChange"
          value={dateInputValue}
          onChange={(e) => handleDayDateChange(e, dayId)}
        />
      </div>
      <button onClick={() => handleDuplicate(dayId)}>Duplicate Day</button>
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
        }
      })}
    </div>
  );
};

export default DayEditor;
