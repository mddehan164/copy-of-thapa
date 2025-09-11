import Link from "next/link";
import React from "react";

export default function page() {
  return (
    <>
      <h1>Movie Page</h1>
      <Link href={"/movies/sdd"}>Go to</Link>
    </>
  );
}
