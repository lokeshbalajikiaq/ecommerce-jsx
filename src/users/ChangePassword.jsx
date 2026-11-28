import { useState } from "react";
import { ToastContainer, toast } from "react-toastify/unstyled";
import { validatePassword } from "../utils/utils";
import axios from "axios";

function ChangePassword() {

    // Get User Data
    const storedUser = localStorage.getItem("user");

    const user = storedUser? JSON.parse(storedUser) : null;

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [oldPasswordError, setOldPasswordError] = useState("");
    const [newPasswordError, setNewPasswordError] = useState("");

    async function updatePassword(e) {

        e.preventDefault();

        const errorCount = 0;

        if(!validatePassword(oldPassword)) {
            setOldPasswordError("Please enter a valid Password");
            errorCount++;
        }

        if(!validatePassword(newPassword)) {
            setNewPasswordError("Please enter a valid Password");
            errorCount++;
        }

        if(errorCount > 0) {
            return;
        }

        const request = {
            username : user.credential.username,
            oldPassword : oldPassword,
            newPassword : newPassword
        }

        try {
            const response = await axios.patch("http://localhost:8050/api/credentials/change-password", request)
            if(response.status === 200) {
                toast.success("Password Changed Successfully")
            }
        }catch(e) {
            console.log(e)
            toast.error(e || "Failed to change the Password")
        }
    }

    return(
        <div className="container py-5">

            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-6">
                    <div className="card border-0 shadow rounded-4 p-4 p-md-5">
                        <div className="text-center mb-4">
                            <h2 className="text-dark fw-bold"> ChangePassword </h2>
                        </div>

                        <form onSubmit={updatePassword}>
                            <div className="form-floating mb-3">
                                <input type="password" name="oldPassword" id="oldPassword"
                                value={oldPassword}
                                onChange={(e) => setOldPassword(e.target.value)}
                                className="form-control"
                                />
                                <label> Old Password </label>
                            </div>

                            <div className="form-floating mb-3">
                                <input type="password" name="newPassword" id="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="form-control"
                                />
                                <label> New Password </label>
                            </div>

                            <div className="d-grid mb-3">
                                <button type="submit" className="btn btn-success py-3 fs-5"> Change Password </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <ToastContainer position="top-center" autoClose = {3000} />
        </div>
    )

}

export default ChangePassword;