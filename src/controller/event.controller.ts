import {
  createEventValidator,
  updateEventValidator,
} from "../validator/event.validation";
import { Request, Response } from "express";
import { Event as EventModel } from "../models/db.schema";

class EventController {
  async createEvent(req: Request, res: Response) {
    try {
      const { error, value } = createEventValidator(req.body);

      if (error) {
        return res.status(400).json({
          statusCode: 400,
          message: "Validation error",
          errors: error.details.map((d) => d.message),
        });
      }
      const eventName = await EventModel.findOne({
        where: { name: value.name },
      });
      if (eventName) {
        return res.status(409).json({
          statusCode: 409,
          message: "Event already exists",
        });
      }
      const { total_row,total_column } = value;
      const rows = "ABDEFGHIJKLMNOPQRSTUVXYZ";
      const seats = total_column*total_row
      // total_row raqam bo‘lsa, rowsdan shuncha harf olamiz
      const selectedRows = rows.slice(0, total_row);

      // endi value.total_row ni stringga almashtiramiz
      value.total_row = selectedRows;

      const newEvent = await EventModel.create({...value,total_seats:seats});

      return res.status(201).json({
        statusCode: 201,
        message: "Successfully created",
        data: newEvent,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }
  async getAllEvent(req: Request, res: Response) {
    try {
      const events = await EventModel.findAll();
      return res.status(200).json({
        statusCode: 200,
        message: "success",
        data: events,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }
  async findOneEvent(req: Request, res: Response) {
    try {
      const event = await EventModel.findByPk(req.params.id);
      if (!event) {
        return res.status(404).json({
          statusCode: 404,
          message: "Event not found",
        });
      }
      return res.status(200).json({
        statusCode: 200,
        message: "success",
        data: event,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }
  async updateEvent(req: Request, res: Response) {
    try {
      // 1. Validatsiya
      const { error, value } = updateEventValidator(req.body);
      if (error) {
        return res.status(400).json({
          statusCode: 400,
          message: "Validation error",
          errors: error.details.map((d) => d.message),
        });
      }

      // 2. Ma'lumot bazasidan eventni topamiz
      const event = await EventModel.findByPk(req.params.id);
      if (!event) {
        return res.status(404).json({
          statusCode: 404,
          message: "Event not found",
        });
      }

      // 3. total_row kiritilgan bo‘lsa — alfavitdan harflarni yangilaymiz
      if (value.total_row) {
        const rows = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; // alfavit to‘liq
        const selectedRows = rows.slice(0, value.total_row); // kiritilgan raqamgacha olamiz
        value.total_row = selectedRows;
      }

      // 4. Yangilash
      await event.update(value);

      return res.status(200).json({
        statusCode: 200,
        message: "Event successfully updated",
        data: event,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }

  async deleteEvent(req: Request, res: Response) {
    try {
      const event = await EventModel.destroy({ where: { id: req.params.id } });
      if (event === 0) {
        return res.status(404).json({
          statusCode: 404,
          message: "Event not found",
        });
      }
      return res.status(200).json({
        statusCode: 200,
        message: "success",
        data: "Deleted successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }
}

export default new EventController();
