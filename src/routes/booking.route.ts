import { Router } from "express";
import bookingsController from "../controller/bookings.controller";

const controller = bookingsController;
const router = Router();

router
  .post("/", controller.createBooking)
  .get("/", controller.getAllBookings)
  .get("/:id", controller.getBookingById)
  .patch("/:id", controller.updateBooking)
  .delete("/:id", controller.deleteBooking);

export default router;
