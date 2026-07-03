import mongoose, { Schema, type Document } from "mongoose";

export interface IReservation extends Document {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: Date;
  time: string;
  occasion?: string;
  specialRequests?: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: Date;
}

const reservationSchema = new Schema<IReservation>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    guests: { type: Number, required: true, min: 1 },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    occasion: { type: String, default: "" },
    specialRequests: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IReservation>("Reservation", reservationSchema);
