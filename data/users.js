import { Types } from "mongoose";

export const userIds = Array.from({ length: 6 }, () => new Types.ObjectId());
const [u1, u2, u3, u4, u5, u6] = userIds;

export const users = [
  {
    _id: u1,
    name: "Alice Johnson",
    email: "alice@example.com",
    password: "hashed_password_1",
    createdAt: "2023-01-01T10:00:00Z",
  },
  {
    _id: u2,
    name: "Bob Smith",
    email: "bob@example.com",
    password: "hashed_password_2",
    createdAt: "2023-02-15T08:30:00Z",
  },
  {
    _id: u3,
    name: "Charlie Lee",
    email: "charlie@example.com",
    password: "hashed_password_3",
    createdAt: "2023-03-01T12:00:00Z",
  },
  {
    _id: u4,
    name: "Diana Prince",
    email: "diana@example.com",
    password: "hashed_password_4",
    createdAt: "2023-04-11T09:45:00Z",
  },
  {
    _id: u5,
    name: "Evan Brown",
    email: "evan@example.com",
    password: "hashed_password_5",
    createdAt: "2023-05-01T14:30:00Z",
  },
  {
    _id: u6,
    name: "Jhonny William",
    email: "jhonny@example.com",
    password: "hashed_password_6",
    createdAt: "2023-06-20T11:00:00Z",
  },
];
