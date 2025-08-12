/**
 * ============== Use Static Generation for a Route with Path Parameters ==============
 * -> In order to render the pages with routes having dynamic path parameters with fetched data
 *    using Static Generation, Next.js build process should first know all the path parameter
 *    combinations for which the page should be pre-rendered.
 * -> To provide Next.js with the path parameter value combinations for which it should generate
 *    the page during the build process, export the function `getStaticPaths`.
 * -> The returned object should have two main properties: `paths` and `fallback`
 * -> `paths` property - should be an array of objects specifying the path parameter value
 *    combinations
 * -> `fallback` property - a boolean value indicating whether the `paths` property value covers
 *    all the possible paths for which the page should be pre-generated
 * -> When `fallback` is false, there is no fallback, meaning if the page is accessed with a non-
 *    supporting path parameter value combination, the user will get a 404 error.
 */

import Head from "next/head";

import MeetupDetails from "../components/meetups/MeetupDetails.js";

import { getAllMeetups, getMeetup } from "../db/index.js";

// executed only during the build process
export async function getStaticPaths() {
  // fetch all the meetup event IDs from the database
  const meetups = await getAllMeetups();

  return {
    paths: meetups.map((meetup) => {
      return { params: { meetupId: meetup.id } };
    }),
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  // fetch the meetup event data from the database
  const meetupDetails = await getMeetup(params.meetupId);

  if (!meetupDetails) {
    return { notFound: true }; // render the default 404 error page
  }

  return {
    props: {
      meetupDetails,
    },
  };
}

export default function MeetupDetailsPage({ meetupDetails }) {
  return (
    <>
      <Head>
        <title>{meetupDetails.title || "Meetup Event"}</title>
        <meta
          name="description"
          content={
            meetupDetails.description ||
            "A short description for the meetup event"
          }
        />
      </Head>
      <MeetupDetails {...meetupDetails} />
    </>
  );
}
