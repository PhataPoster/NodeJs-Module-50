import { fetchUserById } from "@/lib/data";

const userDetailsPage = async ({params}) => {

    const {userId} = await params;
    const user = await fetchUserById(userId);
    console.log(user);
    return (
        <div>
            <h1>User Details</h1>

           <div className="w-7xl mx-auto p-10 border-4 rounded-2xl shadow-lg mt-10">
             <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
            <p>Department: {user.department}</p>
            <p>Description: {user.description}</p>
           </div>
        </div>
    );
};

export default userDetailsPage;