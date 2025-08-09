import MeetupList from "../components/meetups/MeetupList.js";

const DUMMY_MEETUP_LIST = [
  {
    id: "m1",
    title: "First React Meetup",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.bBF9YhOB6ISBaTJBLv51CQHaE8?cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3",
    address: "building 01, London",
  },
];

export default function HomePage() {
  return <MeetupList meetups={DUMMY_MEETUP_LIST} />;
}
