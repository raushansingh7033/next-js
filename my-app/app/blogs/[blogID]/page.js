export default async function Blog({ params }) {
  console.log(await params)
  const {blogID}=await params;
  return <>
    <div>BLOG1{blogID}</div>
  </>
}