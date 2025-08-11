/**
 * ============================ Static Generation ============================
 * -> By default, a component in Next.js version 13< is a client-side component,
 *    meaning the component is pre-rendered in the server side, the HTML + JS is sent
 *    to the browser, and gets hydrated by React in the browser to handle events,
 *    states, side effects, etc.
 * -> To enable server-side pre-rendering and pre=popoulate the page with all the
 *    data, use either Static Generation (SSG) and Server-Side Rendering (SSR).
 * -> 1. Static Generation (SSG) - declared by exporting a function named `getStaticProps`,
 *    which will return fetched/generated/read data as props to the main React component.
 * -> The retured object's structure: { props: { meetupList: [] }, revalidate: 10 }
 * -> Property `revalidate` - revalidates the page every N seconds, where N is the value
 *    of the property, if there are incoming GET requests for this page
 * -> `getStaticProps` function will receive an input parameter, `context`, which will
 *    contain a property `params` containing path parameter variable values in the current URL
 * -> 2. Server-Side Rendering (SSR) - declared by exporting a function named `getServerSideProps`,
 *    which will return fetched/generated/read data as props to the main React component.
 * -> The returned object's structure: { props: { meetupList: [] } }
 * -> When using SSR, the page is going to get rerendered every time a user sends a GET request
 *    to view this page.
 * -> `getServerSideProps` function will receive one input parameter, `context`, which will
 *    contain properties, `req` and `res`, to access the query parameters included in the HTTP
 *    request and more.
 */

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

// Static Generation (SSG)
export async function getStaticProps() {
  console.log("HomePage - getStaticProps - I'm here");

  // await for some async operation (DB, external API) to be resolved

  return {
    props: {
      meetupList: DUMMY_MEETUP_LIST,
    },
    // revalidate: 10, // 10 seconds
  };
}

// // Server-Side Rendering (SSR)
// export async function getServerSideProps() {
//   console.log("HomePage - getServerSideProps - I'm here");

//   // await for some async operation (DB, external API) to be resolved

//   return {
//     props: {
//       meetupList: DUMMY_MEETUP_LIST,
//     },
//   };
// }

export default function HomePage({ meetupList }) {
  return <MeetupList meetups={meetupList} />;
}
