import { MongoClient, ObjectId } from "mongodb";

export async function getAllMeetups() {
  const client = await MongoClient.connect(
    `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@react-course.sb0i2q1.mongodb.net/${process.env.DB_DATABASE}?retryWrites=true&w=majority&appName=react-course`
  );

  const db = client.db();

  const meetupCollection = db.collection("meetups");

  // reading all the documents from the collection
  const meetupArray = await meetupCollection.find().toArray();
  // remove `_id` from document elements
  const modifiedMeetupArray = meetupArray.map((meetup) => {
    return {
      id: meetup._id.toString(),
      title: meetup.title,
      image: meetup.image,
      address: meetup.address,
      description: meetup.description,
    };
  });

  await client.close();

  return modifiedMeetupArray;
}

export async function getMeetup(id) {
  console.log("getMeetup - I'm here");

  const client = await MongoClient.connect(
    `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@react-course.sb0i2q1.mongodb.net/${process.env.DB_DATABASE}?retryWrites=true&w=majority&appName=react-course`
  );

  const db = client.db();

  const meetupCollection = db.collection("meetups");

  let meetup = null;
  try {
    meetup = await meetupCollection.findOne({ _id: new ObjectId(id) });

    if (!meetup) {
      console.log(`getMeetup - meetup event not found (id: ${id})`);
      throw new Error(`getMeetup - meetup event not found (id: ${id})`);
    }

    meetup.id = meetup._id.toString();
    delete meetup._id;
  } catch (error) {}

  await client.close();

  return meetup;
}

export async function insertMeetup(meetup) {
  const client = await MongoClient.connect(
    `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@react-course.sb0i2q1.mongodb.net/${process.env.DB_DATABASE}?retryWrites=true&w=majority&appName=react-course`
  );

  const db = client.db();

  const meetupCollection = db.collection("meetups");

  // inserting one document to the collection
  const result = await meetupCollection.insertOne(meetup);

  await client.close();

  return result;
}
