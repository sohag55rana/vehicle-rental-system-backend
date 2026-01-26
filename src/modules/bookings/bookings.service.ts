import { pool } from "../../config/db";

const createBooking = async (payload: any) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  const vehicle = await pool.query("SELECT * FROM vehicles WHERE id = $1", [
    vehicle_id,
  ]);

  if (vehicle.rows.length === 0) throw new Error("Vehicle not found!");
  if (vehicle.rows[0].availability_status !== "available") {
    throw new Error("Vehicle is already booked!");
  }

  const start = new Date(rent_start_date);
  const end = new Date(rent_end_date);
  const diffInTime = end.getTime() - start.getTime();
  const diffInDays = Math.ceil(diffInTime / (1000 * 3600 * 24));

  if (diffInDays <= 0)
    throw new Error("Rent end date must be after start date!");

  const totalPrice = diffInDays * vehicle.rows[0].daily_rent_price;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const bookingResult = await client.query(
      `INSERT INTO bookings (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status) 
       VALUES ($1, $2, $3, $4, $5, 'active') RETURNING *`,
      [customer_id, vehicle_id, rent_start_date, rent_end_date, totalPrice],
    );

    await client.query(
      "UPDATE vehicles SET availability_status = 'booked' WHERE id = $1",
      [vehicle_id],
    );

    await client.query("COMMIT");
    return bookingResult.rows[0];
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};

const getAllBookings = async (userRole: string, userId: number) => {
  if (userRole === "admin") {
    const query = `SELECT b.*, u.name as customer_name, v.vehicle_name FROM bookings b 
                   JOIN users u ON b.customer_id = u.id 
                   JOIN vehicles v ON b.vehicle_id = v.id`;
    return (await pool.query(query)).rows;
  } else {
    const query = `SELECT b.*, v.vehicle_name FROM bookings b 
                   JOIN vehicles v ON b.vehicle_id = v.id WHERE b.customer_id = $1`;
    return (await pool.query(query, [userId])).rows;
  }
};

const updateBookingStatus = async (
  bookingId: string,
  status: string,
  userRole: string,
) => {
  const booking = await pool.query("SELECT * FROM bookings WHERE id = $1", [
    bookingId,
  ]);
  if (booking.rows.length === 0) throw new Error("Booking not found");

  const vehicleId = booking.rows[0].vehicle_id;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *`,
      [status, bookingId],
    );

    if (status === "cancelled" || status === "returned") {
      await client.query(
        "UPDATE vehicles SET availability_status = 'available' WHERE id = $1",
        [vehicleId],
      );
    }

    await client.query("COMMIT");
    return result.rows[0];
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};

export const bookingService = {
  createBooking,
  getAllBookings,
  updateBookingStatus,
};
