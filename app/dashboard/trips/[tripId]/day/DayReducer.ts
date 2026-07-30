import { v4 as uuid } from "uuid";
import type { DayDTO } from "@/types/day";
import type Block from "@/types/block";

interface BaseReducerAction {
  type:
    | "add"
    | "delete"
    | "duplicate"
    | "date"
    | "block-change"
    | "rebuild-calendar";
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
interface RebuildCalendarReducerAction extends BaseReducerAction {
  type: "rebuild-calendar";
  startDate: string;
  endDate: string | null;
}
export type DayReducerAction =
  | AddReducerAction
  | DeleteReducerAction
  | DuplicateReducerAction
  | DateReducerAction
  | BlockChangeReducerAction
  | RebuildCalendarReducerAction;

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
    case "block-change":
      return days.map((d) => {
        if (d.day && d.day.id === action.id) {
          return { ...d, day: { ...d.day, blocks: action.newBlocks } };
        } else {
          return d;
        }
      });
    case "rebuild-calendar": {
      const dayMap = new Map(
        days
          .filter((c) => c.day)
          .map((c) => [new Date(c.date).toDateString(), c.day!]),
      );

      const calendar = [];

      const start = new Date(action.startDate);
      const end = action.endDate ? new Date(action.endDate) : new Date();

      for (
        let date = new Date(start);
        date <= end;
        date.setDate(date.getDate() + 1)
      ) {
        calendar.push({
          date: new Date(date),
          day: dayMap.get(date.toDateString()),
        });
      }
      return calendar;
    }
    default: {
      console.log(action.type);
      throw new Error("Unknown action type");
    }
  }
};
export default dayReducer;
