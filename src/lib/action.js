import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export const addUser = async (formData) =>{
    "use server";
    const newUser = Object.fromEntries(formData.entries());

    const res = await fetch("http://localhost:5000/users", {
        method: 'POST',
        headers:{
            'content-type' : 'application/json' 
        },
        body: JSON.stringify(newUser)
    })
    const data = await res.json();
    console.log(data);
    data.insertedId && 
        revalidatePath('/users')

    return data;
}

export const deleteUser = async (userId) => {
    "use server";
    const res = await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'DELETE'
    })
    const data = await res.json();
   
    data.deletedCount > 0 && 
      revalidatePath('/users')
    
    return data;
}

export const updateUser = async (formData,userId) => {
    "use server";
    const updatedUser = Object.fromEntries(formData.entries());
    const res = await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'PATCH',
        headers:{
            'content-type': 'application/json'
        },
        body: JSON.stringify(updatedUser)


    })
    const data = await res.json();
    
    if(data.modifiedCount > 0){
        revalidatePath('/users');
        redirect('/');
    }
    
    
    return data;
}