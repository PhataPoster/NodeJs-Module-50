import { Envelope } from "@gravity-ui/icons";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";

const AddUser = ({ addUserAction }) => {
    return (
        <div className="flex justify-end p-4 ">
            <Modal>
                <Button variant="secondary">+ Add User</Button>
                <Modal.Backdrop>
                    <Modal.Container placement="auto">
                        <Modal.Dialog className="sm:max-w-md">
                            <Modal.CloseTrigger />
                            <Modal.Body className="p-6">
                                <Surface variant="default">
                                    <form action = {addUserAction} className="flex flex-col gap-4">
                                        <TextField className="w-full" name="name" type="text">
                                            <Label>Name</Label>
                                            <Input placeholder="Enter your name" />
                                        </TextField>
                                        <TextField className="w-full" name="email" type="email">
                                            <Label>Email</Label>
                                            <Input placeholder="Enter your email" />
                                        </TextField>
                                        <TextField className="w-full" name="phone" type="tel">
                                            <Label>Phone</Label>
                                            <Input placeholder="Enter your phone number" />
                                        </TextField>
                                        <TextField className="w-full" name="department" type="text">
                                            <Label>Department</Label>
                                            <Input placeholder="Enter your department name" />
                                        </TextField>
                                        <TextField className="w-full" name="role" type="text">
                                            <Label>Role</Label>
                                            <Input placeholder="Enter your role" />
                                        </TextField>
                                        <TextField className="w-full" name="description" type="text">
                                            <Label>Description</Label>
                                            <Input type="" placeholder="Enter your description" />
                                        </TextField>
                                        <Modal.Footer>
                                            <Button slot="close" variant="secondary">
                                                Cancel
                                            </Button>
                                            <Button type="submit" slot="close" variant="primary">
                                                Add User
                                            </Button>
                                        </Modal.Footer>
                                    </form>
                                </Surface>
                            </Modal.Body>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </Modal>
        </div>
    );
};

export default AddUser;