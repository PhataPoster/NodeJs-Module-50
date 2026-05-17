import AddUser from "@/components/AddUser";
import ShowUsers from "@/components/ShowUsers";
import { addUser, deleteUser } from "@/lib/action";
import { fetchUsers } from "@/lib/data";


import Image from "next/image";

export default async function Home() {
  const users = await fetchUsers();
  

  return (
   <div>
     home page

     <AddUser addUserAction = {addUser} />
     
     <ShowUsers deleteUserCollection = {deleteUser} users = {users}  />
   </div>
  );
}
