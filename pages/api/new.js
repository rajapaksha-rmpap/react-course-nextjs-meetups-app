/** ============================ API Routes with Next.js Pages Router ============================
 * -> Should always be declared inside `pages/api/` folder, and the API route will be defined with
 *    the file name.
 * -> API routes do not serve a renderable web page to the client but instead process mutating HTTP
 *    requests, such as POST, PUT, PATCH, and DELETE.
 * -> Declare and export as default a function, which will handle the incoming HTTP request
 * -> The handler function will receive two input parameters: `req` and `res`
 */

// route = [domain]/api/new

/**
 * MongoDB
 * - username - rajapaksharmpap
 * - password - Kn96BYw4UbM7QUtR
 */

import { MongoClient } from "mongodb";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "http method is not supported" });
  }

  // validate the req body for unnceccessary properties
  const { title, image, address, description } = req.body;
  if (!title || !image || !address || !description) {
    return res
      .status(400)
      .json({ message: "meetup event data is not in correct format" });
  }

  try {
    const client = await MongoClient.connect(
      // database - meetups
      `mongodb+srv://rajapaksharmpap:Kn96BYw4UbM7QUtR@react-course.sb0i2q1.mongodb.net/meetups?retryWrites=true&w=majority&appName=react-course`
    );
    const db = client.db();

    // collections in NoSQL DBs === tables in SQL DBs
    const meetupsCollection = db.collection("meetups");

    // inserts a single document to MongoDB collection (document in NoSQL === row/record in SQL)
    const newMeetup = await meetupsCollection.insertOne({
      title,
      image,
      address,
      description,
    });
    console.log(newMeetup);

    client.close();
  } catch (error) {
    return res.status(500).json({ message: "internal server error" });
  }

  res.status(201).json({
    message: "new meetup event was successfully created",
  });
}
