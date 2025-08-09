import MeetupDetails from "../components/meetups/MeetupDetails.js";

const MEETUP = {
  id: "m1",
  title: "MEETUP TITLE",
  image:
    "https://tse3.mm.bing.net/th/id/OIP.bBF9YhOB6ISBaTJBLv51CQHaE8?cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3",
  address: "No 1, Street 1, City 1, Country",
  description: "Here is a simple description of the meetup event.",
};

export default function MeetupDetailsPage() {
  return <MeetupDetails {...MEETUP} />;
}
