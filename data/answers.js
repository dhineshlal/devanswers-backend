import { Types } from "mongoose";
import { questionIds } from "./questions.js";
import { userIds } from "./users.js";

const [u1, u2, u3, u4, u5] = userIds;
const [q1, q2, q3, , q5] = questionIds;
const answerIds = Array.from({ length: 7 }, () => new Types.ObjectId());
const [a1, a2, a3, a4, a5, a6, a7] = answerIds;

export const answers = [
  {
    _id: a1,
    questionId: q1,
    answerText:
      "you can center a div using flexbox by setting `display: flex`, `justify-content: center`, and `align-items: center` on the parent container.",
    author: u3,
    upvotes: [u1, u3],
    downvotes: [],
    voteCount: 2,
    createdAt: "2023-10-01T12:00:00Z",
  },
  {
    _id: a2,
    questionId: q2,
    answerText:
      "`var` is function-scoped, while `let` and `const` are block-scoped. use `const` when you don't plan to reassign, and `let` otherwise.",
    author: u3,
    upvotes: [],
    downvotes: [],
    voteCount: 0,
    createdAt: "2024-12-11T10:05:00Z",
  },
  {
    _id: a3,
    questionId: q3,
    answerText:
      "use `react.memo`, `usecallback`, and pagination or virtualization (like `react-window`) to improve react app performance.",
    author: u4,
    upvotes: [u5, u1, u3, u2, u4],
    downvotes: [],
    voteCount: 5,
    createdAt: "2025-03-06T14:15:00Z",
  },
  {
    _id: a4,
    questionId: q3,
    answerText: "you can also try to lazy load components and split your bundle.",
    author: u5,
    upvotes: [],
    downvotes: [],
    voteCount: 0,
    createdAt: "2024-11-17T19:30:00Z",
  },
  {
    _id: a5,
    questionId: q5,
    answerText:
      "in react router v6, use `<browserrouter>`, `<routes>` and `<route>` elements to define routes.",
    author: u1,
    upvotes: [u2],
    downvotes: [],
    voteCount: 1,
    createdAt: "2024-10-11T09:45:00Z",
  },
  {
    _id: a6,
    questionId: q1,
    answerText: "You can center a div using flex",
    author: u1,
    upvotes: [u2],
    downvotes: [],
    voteCount: 1,
    createdAt: "2023-12-10T19:15:00Z",
  },
  {
    _id: a7,
    questionId: q1,
    answerText: "you can center div using margin auto horizontally",
    author: u2,
    upvotes: [u1, u2, u3, u4, u5],
    downvotes: [],
    voteCount: 5,
    createdAt: "2025-05-12T06:35:00Z",
  },
];
