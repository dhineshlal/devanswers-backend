import { Types } from "mongoose";
import { userIds } from "./users.js";

const [u1, u2, u3, u4, u5] = userIds;
export const questionIds = Array.from({ length: 7 }, () => new Types.ObjectId());
const [q1, q2, q3, q4, q5, q6, q7] = questionIds;

export const questions = [
  {
    _id: q1,
    title: "How do I center a div using css flexbox?",
    description:
      "I'm trying to center a div both vertically and horizontally using flexbox. i've set `display: flex` and tried `justify-content` and `align-items`, but it's not centering. any suggestions?",
    tags: ["css", "html"],
    upvotes: [u2, u3],
    downvotes: [],
    voteCount: 2,
    views: 120,
    author: u1,
    createdAt: "2023-08-01T12:00:00Z",
  },
  {
    _id: q2,
    title: "What is the difference between let, const, and var in javascript?",
    description:
      "I'm confused about when to use let, const, or var in javascript. can someone explain the differences and best practices for using each?",
    tags: ["javascript"],
    upvotes: [],
    downvotes: [],
    voteCount: 0,
    views: 45,
    author: u2,
    createdAt: "2023-09-11T10:05:00Z",
  },
  {
    _id: q3,
    title: "How can I improve the performance of a react app?",
    description:
      "My react application is lagging when rendering large lists. What are some effective techniques to optimize performance?",
    tags: ["react", "performance"],
    upvotes: [u4, u5, u1],
    downvotes: [],
    voteCount: 3,
    views: 80,
    author: u3,
    createdAt: "2023-03-06T11:15:00Z",
  },
  {
    _id: q4,
    title: "Why is my async function returning a promise instead of the actual value?",
    description:
      "I have an async function that returns data, but when I call it, I get a promise instead of the value. What am I doing wrong?",
    tags: ["javascript", "async", "js"],
    upvotes: [u1],
    downvotes: [u5],
    voteCount: 0,
    views: 32,
    author: u4,
    createdAt: "2023-07-20T15:30:00Z",
  },
  {
    _id: q5,
    title: "How do I set up routing with react router v6?",
    description:
      "I'm new to react router v6 and can't figure out how to define routes correctly. Can someone provide a basic example?",
    tags: ["react", "react-router"],
    upvotes: [],
    downvotes: [],
    voteCount: 0,
    views: 10,
    author: u5,
    createdAt: "2023-04-11T09:45:00Z",
  },
  {
    _id: q6,
    title: "What are the best practices for handling errors in Node.js?",
    description:
      "I want to implement proper error handling in my Node.js application. What are the recommended patterns and best practices?",
    tags: ["nodejs", "javascript", "error-handling"],
    upvotes: [u1, u4],
    downvotes: [],
    voteCount: 2,
    views: 65,
    author: u2,
    createdAt: "2024-06-15T14:30:00Z",
  },
  {
    _id: q7,
    title: "How to implement authentication with JWT in Express?",
    description:
      "I'm building a REST API and need to implement JWT-based authentication. What's the best approach?",
    tags: ["nodejs", "express", "jwt", "authentication"],
    upvotes: [u3],
    downvotes: [],
    voteCount: 1,
    views: 42,
    author: u4,
    createdAt: "2025-01-20T08:15:00Z",
  },
];
