import Link from "next/link";


export default async function Home({ params, searchParams }) {
  // console.log(props)
  //console.log(await params)
  //console.log(await searchParams)
  return (
    <>
      <h1>Technical Agency</h1>
      <Link href="/blogs">Blogs</Link>
      {" "}
      <Link href="/about" >About</Link>
      {"  "}
      <Link href="/service">Service</Link>

    </>
  );
}
