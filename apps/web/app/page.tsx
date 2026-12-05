import { prismaClient } from "@repo/db/client";



export default async function Home() {
   const user = await prismaClient.user.findFirst();
  return (
    <div>
      <h1>{user?.name}</h1>
      <h2>{user?.password}</h2>
    </div>
  );
}
