import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import conn_db from "../config/db.js";
import Quiz from "../models/Quiz.js";
import User from "../models/User.js";
import { seedQuizzes } from "../data/seedQuizzes.js";

const creatorAccount = {
  name: "Codify Creator",
  email: "creator@codify.dev",
  password: "Codify@123",
  role: "creator",
};

const learnerAccount = {
  name: "Codify Learner",
  email: "learner@codify.dev",
  password: "Codify@123",
  role: "user",
};

const upsertUser = async (account) => {
  const password = await bcrypt.hash(account.password, 10);

  return User.findOneAndUpdate(
    { email: account.email },
    {
      $setOnInsert: {
        name: account.name,
        email: account.email,
        password,
        role: account.role,
      },
    },
    { new: true, upsert: true }
  );
};

const runSeed = async () => {
  await conn_db();

  const creator = await upsertUser(creatorAccount);
  await upsertUser(learnerAccount);

  for (const quiz of seedQuizzes) {
    await Quiz.findOneAndUpdate(
      { tech: quiz.tech, title: quiz.title, createdBy: creator._id },
      {
        $set: {
          tech: quiz.tech,
          title: quiz.title,
          questions: quiz.questions,
          createdBy: creator._id,
        },
        $setOnInsert: {
          totalAttempts: 0,
        },
      },
      { upsert: true, new: true }
    );
  }

  console.log(`Seed complete: ${seedQuizzes.length} quizzes`);
  console.log(`Creator login: ${creatorAccount.email} / ${creatorAccount.password}`);
  console.log(`Learner login: ${learnerAccount.email} / ${learnerAccount.password}`);
};

runSeed()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
