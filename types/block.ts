import mongoose from "mongoose";

interface BaseBlock {
  _id?: mongoose.ObjectId;
  clientId: string;
  type: "text" | "budget" | "location";
  order: number;
}
interface TextBlock extends BaseBlock {
  type: "text";
  content: string;
}
interface BudgetBlock extends BaseBlock {
  type: "budget";
  amount: number;
  category: string;
  currency: string;
}
interface LocationBlock extends BaseBlock {
  type: "location";
  name: string;
  lat: number;
  lng: number;
}
type Block = TextBlock | BudgetBlock | LocationBlock;

export default Block;
