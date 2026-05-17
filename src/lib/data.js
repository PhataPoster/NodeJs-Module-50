export const fetchUsers = async () =>{
        const res = await fetch('http://localhost:5000/users');
        const data = await res.json();
        // console.log(data);
        return data;
}

export const fetchUserById = async (userId) => {
    const res = await fetch(`http://localhost:5000/users/${userId}`);
    const data = await res.json();
    return data;
}