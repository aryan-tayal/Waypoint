import mongoose from "mongoose";

interface BaseBlock {
  _id?: mongoose.ObjectId;
  clientId: string;
  type: "text" | "budget" | "location" | "image";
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
interface ImageBlock extends BaseBlock {
  type: "image";
  images: string[];
}
type Block = TextBlock | BudgetBlock | LocationBlock | ImageBlock;

export default Block;
