import NewMeetupForm from "../components/meetups/NewMeetupForm.js";

export default function NewEventPage() {
  function handleAddMeetup(meetUpData) {
    console.log(meetUpData);
  }

  return <NewMeetupForm onAddMeetup={handleAddMeetup} />;
}
