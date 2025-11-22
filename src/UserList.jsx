import axios from "axios";

import { useEffect, useState } from "react";

const UserList = () => {
  const [userList, setUserList] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUserList(response.data);
      })
      .catch((error) => {
        console.log("error fetching user", error);
      });
  }, []);
  return (
    <div className="m-5">
      <h1 className="text-5xl font-mono underline">List of Users</h1>
      <ul className="list-disc">
        {userList.map((user) => {
          return(
             <li key={user.id}>
            <strong>{user.name}</strong>
            <br />
            Email:{user.email}
            <br />
            phone:{user.phone}
          </li>
          )
         ;
        })}
      </ul>
    </div>
  );
};
export default UserList;
