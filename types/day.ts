import type Block from "./block";

export interface DayDTO {
  id: string;
  date: string;
  trip: string;
  blocks: Block[];
}
