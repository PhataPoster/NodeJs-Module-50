import { updateUser } from "@/lib/action";
import { fetchUserById } from "@/lib/data";
import { Button, Input, Label, TextField } from "@heroui/react";

const EditUserPage = async ({ params }) => {
    const { userId } = await params;

    const user = await fetchUserById(userId);
    // console.log(user);

    const handleUpdateUserWithId = async (formData) =>{
        "use server";
        await updateUser(formData,userId);
    }

    return (
        <div className="w-3xl p-10 mx-auto">
            <form action={handleUpdateUserWithId} className="flex flex-col gap-4 border-4 rounded-2xl shadow-lg p-2">
                <TextField className="w-full" name="name" type="text" defaultValue = {user?.name}>
                    <Label>Name</Label>
                    <Input placeholder="Enter your name" />
                </TextField>
                <TextField className="w-full" name="email" type="email" defaultValue = {user?.email}>
                    <Label>Email</Label>
                    <Input placeholder="Enter your email" />
                </TextField>
                <TextField className="w-full" name="phone" type="tel" defaultValue = {user?.phone}>
                    <Label>Phone</Label>
                    <Input placeholder="Enter your phone number" />
                </TextField>
                <TextField className="w-full" name="department" type="text" defaultValue = {user?.department}>
                    <Label>Department</Label>
                    <Input placeholder="Enter your department name" />
                </TextField>
                <TextField className="w-full" name="role" type="text" defaultValue = {user?.role}>
                    <Label>Role</Label>
                    <Input placeholder="Enter your role" />
                </TextField>
                <TextField className="w-full" name="description" type="text" defaultValue = {user.description}>
                    <Label>Description</Label>
                    <Input type="" placeholder="Enter your description" />
                </TextField>

                <div className="flex gap-2">
                    <Button slot="close" variant="secondary">
                    Cancel
                </Button>
                <Button type="submit" slot="close" variant="primary">
                    Update user
                </Button>

                </div>
            </form>
        </div>
    );
};

export default EditUserPage;