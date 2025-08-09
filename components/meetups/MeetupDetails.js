import Link from "next/link";

import classes from "./MeetupDetails.module.css";

export default function MeetupDetails({ title, address, description, image }) {
  // image should point to a URL accessed over web

  return (
    <section className={classes.details}>
      <Link href="/">Go Back</Link>
      <div>
        <img src={image} alt={title} />
        <h2>{title}</h2>
        <address>{address}</address>
        <p>{description}</p>
      </div>
    </section>
  );
}
