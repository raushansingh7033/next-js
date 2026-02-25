import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Link href="/about">About</Link>
      <br />
      <Link href="/home">Home</Link>
      <br />
      <Link href="/service">Service</Link>
      <br />
      <Link href="blogs">Blogs</Link>
    </>
  );
}
