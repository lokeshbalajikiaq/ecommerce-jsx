import axios from "axios";
import { useEffect, useState } from "react";


function UserList() {

    const [users, setUsers] = useState([])

    useEffect(() => {
        fetchUsers();
    },[]);

    async function fetchUsers() {

        try {
            const response = await axios.get("http://localhost:8050/api/users");
            setUsers(response.data);
            console.log(response.data)
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <div className="container py-5">

            <div className="table-responsive mt-4">

                <h2 className="text-success mb-4"> User Details </h2>

                {
                    users.length > 1 ? (
                        <div className="row">
                            <div className="col-md-7 col-lg-6">
                                <table className="table table-bordered table-striped">
                                    
                                    <thead>
                                        <tr>
                                            <th> First Name </th>
                                            <th> Last Name </th>
                                            <th> Username </th>
                                            <th> Email </th>
                                            <th> Phone </th>
                                            <th> Role </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {
                                            users.map((user, index) => (
                                                <tr key={user.userId || index}>
                                                    <td> {user.firstName} </td>
                                                    <td> {user.lastName} </td>
                                                    <td> {user.credential.username} </td>
                                                    <td> {user.email} </td>
                                                    <td> {user.phone} </td>
                                                    <td> {user.credential.roleBasedAuthority} </td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>


                                </table>
                            </div>
                        </div>


                    ) 
                    : 
                    (<> </> )
                }

            </div>

        </div>
    )

}

export default UserList;