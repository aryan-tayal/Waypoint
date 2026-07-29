import { v4 as uuid } from "uuid";
import type { DayDTO } from "@/types/day";
import type Block from "@/types/block";

interface BaseReducerAction {
  type: "add" | "delete" | "duplicate" | "date" | "block-change";
}
interface AddReducerAction extends BaseReducerAction {
  type: "add";
  date: string;
  tripId: string;
}
interface DeleteReducerAction extends BaseReducerAction {
  type: "delete";
  date: string;
}
interface DuplicateReducerAction extends BaseReducerAction {
  type: "duplicate";
  id: string;
}
interface DateReducerAction extends BaseReducerAction {
  type: "date";
  id: string;
  target: HTMLInputElement;
}
interface BlockChangeReducerAction extends BaseReducerAction {
  type: "block-change";
  id: string;
  newBlocks: Block[];
}
type DayReducerAction =
  | AddReducerAction
  | DeleteReducerAction
  | DuplicateReducerAction
  | DateReducerAction
  | BlockChangeReducerAction;

interface CalendarItem {
  date: Date;
  day: DayDTO | undefined;
}
const dayReducer = (days: CalendarItem[], action: DayReducerAction) => {
  switch (action.type) {
    case "add":
      return days.map((d) =>
        d.date.toDateString() === action.date
          ? {
              ...d,
              day: {
                id: uuid(),
                date: action.date,
                blocks: [],
                trip: action.tripId,
              },
            }
          : d,
      );

    case "delete":
      return days.map((d) =>
        d.date.toDateString() === action.date
          ? {
              ...d,
              day: undefined,
            }
          : d,
      );

    // case "duplicate":
    //   const index = days.findIndex((d) => d.id === action.id);
    //   if (index === -1) return days;
    //   const original = days[index];
    //   const duplicate: DayDTO = {
    //     ...structuredClone(original),
    //     id: uuid(),
    //   };
    //   return [...days.slice(0, index + 1), duplicate, ...days.slice(index + 1)];
    // case "date":
    //   return days.map((d) =>
    //     d.id === action.id
    //       ? { ...d, date: new Date(action.target.value).toDateString() }
    //       : d,
    //   );
    case "block-change":
      return days.map((d) => {
        if (d.day && d.day.id === action.id) {
          return { ...d, day: { ...d.day, blocks: action.newBlocks } };
        } else {
          return d;
        }
      });
    default: {
      console.log(action.type);
      throw new Error("Unknown action type");
    }
  }
};
export default dayReducer;
