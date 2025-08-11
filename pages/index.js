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

import Head from "next/head.js";

import MeetupList from "../components/meetups/MeetupList.js";

import { getAllMeetups } from "../db/index.js";

// Static Generation (SSG)
export async function getStaticProps() {
  console.log("HomePage - getStaticProps - I'm here");

  // get all meetups from the database
  const meetupList = await getAllMeetups();

  return {
    props: {
      meetupList,
    },
    // revalidate: 10, // 10 seconds
  };
}

// // Server-Side Rendering (SSR)
// export async function getServerSideProps() {
//   console.log("HomePage - getServerSideProps - I'm here");

//   // get all meetups from the database
//  const meetupList = await getAllMeetups();

//   return {
//     props: {
//       meetupList,
//     },
//   };
// }

export default function HomePage({ meetupList }) {
  return (
    <>
      <Head>
        <title>Events with Next.js</title>
        <meta
          name="description"
          content="View all upcoming meetups and create new events with our newest web app powered by Next.js"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <MeetupList meetups={meetupList} />
    </>
  );
}
