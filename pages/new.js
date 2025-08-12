import Head from "next/head";
import { useRouter } from "next/router.js";
import { useMutation } from "@tanstack/react-query";

import NewMeetupForm from "../components/meetups/NewMeetupForm.js";

async function postNewMeetup(meetupData) {
  // send a POST HTTP request to '/api/new' route with the form data
  const response = await fetch("/api/new", {
    method: "POST",
    body: JSON.stringify(meetupData),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    console.log("NewEventPage - postNewMeetup - creating a new event failed");
    const error = new Error("Creating the new event failed");
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }
}

export default function NewEventPage() {
  const router = useRouter();
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: postNewMeetup,
    onSuccess: async () => {
      console.log(
        "NewEventPage - handleAddMeetup - successfully created a new event"
      );

      router.push("/"); // navigate back to the home page
    },
  });

  async function handleAddMeetup(meetupData) {
    console.log("NewEventPage - handleAddMeetup - creating a new meetup event");
    mutate(meetupData);
  }

  return (
    <>
      <Head>
        <title>Add a New Meetup</title>
        <meta
          name="description"
          content="Add a new meetup for an upcoming event"
        />
      </Head>
      <NewMeetupForm
        isSubmitting={isPending}
        isError={isError}
        error={error}
        onAddMeetup={handleAddMeetup}
      />
    </>
  );
}
