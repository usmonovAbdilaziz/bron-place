import {
  createBookingValidation,
  updateBookingValidation,
} from "../validator/bookings.validation";
import { Event as EventModel, Bookings } from "../models/db.schema";
import { Request, Response } from "express";

class BookingsController {
  // ✅ CREATE
  async createBooking(req: Request, res: Response) {
    try {
      const { error, value } = createBookingValidation(req.body);
      if (error) {
        return res.status(400).json({
          statusCode: 400,
          message: "Validation error",
          errors: error.details.map((d) => d.message),
        });
      }

      const { event_id, count_mesto } = value;
      const existingBooking = await Bookings.findOne({
        where: { count_mesto },
      });
      if (existingBooking) {
        return res.status(409).json({
          statusCode: 409,
          message: "This seat is already booked",
        });
      }

      const event = await EventModel.findByPk(event_id);
      if (!event) {
        return res.status(404).json({
          statusCode: 404,
          message: "Event not found",
        });
      }

      const bron = count_mesto.split(",");
      const rows = bron[1].toUpperCase();
      const dataEvent = event.dataValues;

      if (
        dataEvent.total_column < Number(bron[0]) ||
        !dataEvent.total_row.includes(rows)
      ) {
        return res.status(404).json({
          statusCode: 404,
          message: "Not found place in Event",
        });
      }

      const totalBookings = await Bookings.count({ where: { event_id } });
      if (totalBookings >= dataEvent.total_seats) {
        return res.status(400).json({
          statusCode: 400,
          message: "All seats for this event are already booked",
        });
      }

      const newBooking = await Bookings.create(value);

      return res.status(201).json({
        statusCode: 201,
        message: "Booking created successfully",
        data: newBooking,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }

  // ✅ READ ALL
  async getAllBookings(req: Request, res: Response) {
    try {
      const bookings = await Bookings.findAll({
        order: [["createdAt", "DESC"]],
      });

      return res.status(200).json({
        statusCode: 200,
        message: "All bookings fetched successfully",
        data: bookings,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }

  // ✅ READ ONE
  async getBookingById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const booking = await Bookings.findByPk(id);

      if (!booking) {
        return res.status(404).json({
          statusCode: 404,
          message: "Booking not found",
        });
      }

      return res.status(200).json({
        statusCode: 200,
        message: "Booking fetched successfully",
        data: booking,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }

  // ✅ UPDATE
  async updateBooking(req: Request, res: Response) {
    try {
      const { error, value } = updateBookingValidation(req.body);
      if (error) {
        return res.status(400).json({
          statusCode: 400,
          message: "Validation error",
          errors: error.details.map((d) => d.message),
        });
      }

      const bookingId = req.params.id;
      const { count_mesto, event_id } = value;

      // 1️⃣ Booking mavjudligini tekshiramiz
      const booking = await Bookings.findByPk(bookingId);
      if (!booking) {
        return res.status(404).json({
          statusCode: 404,
          message: "Booking not found",
        });
      }

      // 2️⃣ event_id berilmagan bo‘lsa, eski event_id ni olamiz
      const targetEventId = event_id || booking.event_id;

      // 3️⃣ Eventni topamiz
      if (targetEventId) {
        const event = await EventModel.findByPk(targetEventId);
        if (!event) {
          return res.status(404).json({
            statusCode: 404,
            message: "Event not found",
          });
        }

        const eventData = event.dataValues;

        // 4️⃣ Eski va yangi joylarni ajratamiz
        const oldMesto = booking.count_mesto.split(",");
        const oldRow = oldMesto[0].trim().toUpperCase();

        const newMesto = count_mesto.split(",");
        const newRow = newMesto[0].trim().toUpperCase();

        // 5️⃣ total_row ni yangilaymiz
        let updatedRows = eventData.total_row;

        // eski joyni qaytarib qo‘shamiz (bo‘shatamiz)
        if (!updatedRows.includes(oldRow)) {
          updatedRows += oldRow;
        }

        // yangi joyni band qilamiz (o‘chirib tashlaymiz)
        updatedRows = updatedRows.replace(newRow, "");

        // 6️⃣ total_column ni (hozircha o‘zgartirmaymiz)
        let updatedColumns = eventData.total_column;

        // 7️⃣ Event ma’lumotlarini yangilaymiz (faqat joylar o‘zgarsa)
        await event.update({
          total_row: updatedRows,
          total_column: updatedColumns,
        });
      }
      // 8️⃣ Bookingni yangilaymiz
      await booking.update({
        count_mesto,
        event_id: targetEventId, // agar event_id o‘zgartirilgan bo‘lsa — shu yerda yangilanadi
      });

      return res.status(200).json({
        statusCode: 200,
        message: "Booking updated successfully",
        data: booking,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  }

  // ✅ DELETE
  async deleteBooking(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const booking = await Bookings.findByPk(id);

      if (!booking) {
        return res.status(404).json({
          statusCode: 404,
          message: "Booking not found",
        });
      }

      await booking.destroy();

      return res.status(200).json({
        statusCode: 200,
        message: "Booking deleted successfully",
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

export default new BookingsController();
