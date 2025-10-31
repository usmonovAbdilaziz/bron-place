import { Router } from "express";
import eventContoller from "../controller/event.controller";
const controller = eventContoller;
const router = Router();

router
  .post("/", controller.createEvent)
  .get("/", controller.getAllEvent)
  .get("/:id", controller.findOneEvent)
  .patch('/:id',controller.updateEvent)
  .delete("/:id", controller.deleteEvent);

export default router;
