import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

type CreateUserPayload = {
  name: string;
  email: string;
  role: string;
  password: string;
  phone: number;
};
const createUser = async (payload: CreateUserPayload) => {
  const { name, email, role, password, phone } = payload;
  const hashedPass = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `INSERT INTO users(name, email, password, phone, role) VALUES($1, $2, $3, $4, $5) RETURNING *`,
    [name, email, hashedPass, phone, role],
  );
  return result;
};

const getUser = async () => {
  const result = await pool.query(`SELECT * FROM users`);
  return result;
};

const getSingleUser = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return result;
};

const updateUser = async (
  name: string,
  email: string,
  phone: number,
  role: string,
  id: string,
) => {
  const result = pool.query(
    `UPDATE users SET name=$1, email=$2, phone=$3, role=$4 WHERE id=$5 RETURNING *`,
    [name, email, phone, role, id],
  );
  return result;
};

const deleteUser = async (id: string) => {
  const result = pool.query(`DELETE FROM users WHERE id = $1`, [id]);
  return result;
};

export const userService = {
  createUser,
  getUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
