import FetchDataClient from "@/components/FetchClient";
import { FetchServer } from "@/components/FetchServer";

function Posts() {
  return (
    <>
      <FetchDataClient />
      <br />
      <FetchServer />
    </>
  );
}

export default Posts;
