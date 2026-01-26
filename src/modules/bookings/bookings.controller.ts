import { Request, Response } from "express";
import { bookingService } from "./bookings.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const bookingData = { ...req.body, customer_id: req.user?.id };
    const result = await bookingService.createBooking(bookingData);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getBookings = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.getAllBookings(
      req.user?.role,
      req.user?.id,
    );
    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
const updateBooking = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const { bookingId } = req.params;

    const result = await bookingService.updateBookingStatus(
      bookingId as string,
      status,
      req.user?.role,
    );

    let message = "Booking updated successfully";
    if (status === "cancelled") message = "Booking cancelled successfully";
    if (status === "returned")
      message = "Booking marked as returned. Vehicle is now available";

    res.status(200).json({
      success: true,
      message: message,
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const bookingController = { createBooking, getBookings, updateBooking };
