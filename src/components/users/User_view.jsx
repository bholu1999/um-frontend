/* eslint-disable no-unused-vars */
import { useEffect, useState, useContext } from "react";
import AuthContext from "../../context/AuthContext";
import Axios from "../../middleware/Axios";
import {
  MagnifyingGlassIcon,
  ChevronUpDownIcon,
} from "@heroicons/react/24/outline";
import { PencilIcon, UserPlusIcon, TrashIcon } from "@heroicons/react/24/solid";
import {
  Card,
  CardHeader,
  Input,
  Typography,
  Button,
  CardBody,
  Chip,
  CardFooter,
  Tabs,
  Avatar,
  IconButton,
  Tooltip,
} from "@material-tailwind/react";
import { Link } from "react-router-dom";

const TABLE_HEAD = [
  "User Name",
  "User Email",
  "Assign Roles",
  "Status",
  "Last Login",
  "Action",
];

const User_view = () => {
  const [allUsers, setAllUsers] = useState(null);
  const { userdata, activity_log_id } = useContext(AuthContext);

  useEffect(() => {
    UserAll();
  }, []);

  const UserAll = async () => {
    try {
      const response = await Axios.get("/users/allusers/");
      let UserData = response.data;

      setAllUsers(UserData);
    } catch (err) {
      console.log(err);
    }
  };

  const UserDelete = async (Id) => {
    try {
      const response = await Axios.delete(`/users/user/${Id}/`);
      if (response) {
        const ActivityLogDetail = {
          activity_log_id: activity_log_id,
          action: "Delete",
          detail: `User Delete with Name`,
        };
        const activity_log_detail_response = await Axios.post(
          "/users/add_user_activity_log_details/",
          ActivityLogDetail
        );
      }
      setAllUsers((pervUser) => pervUser.filter((user) => user.user_id !== Id));
    } catch (err) {
      console.log(err);
    }
  };

  let Add_Permission = userdata.some((item) =>
    item.permissions.includes("Add")
  );
  let Edit_Permission = userdata.some((item) =>
    item.permissions.includes("Edit")
  );
  let Delete_Permission = userdata.some((item) =>
    item.permissions.includes("Delete")
  );

  return (
    <Card className="h-full w-full mt-10">
      <CardHeader variant="gradient" color="gray" className="mr-8 p-6">
        <Typography variant="h6" color="white">
          Users
        </Typography>
      </CardHeader>
      <CardHeader floated={false} shadow={false} className="rounded-none">
        {Add_Permission == true ? (
          <div className="flex items-center justify-end mr-5">
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <Link to="/users">
                <Button className="flex items-center gap-3" size="sm">
                  <UserPlusIcon strokeWidth={2} className="h-6 w-4" /> Add User
                </Button>
              </Link>
            </div>
          </div>
        ) : null}
      </CardHeader>
      <CardBody className="overflow-scroll">
        <table className="w-full table-auto text-left">
          <thead>
            <tr>
              {TABLE_HEAD.map((head, index) => (
                <th
                  key={head}
                  className="cursor-pointer border-y border-blue-gray-100 bg-blue-gray-50/50 p-4 transition-colors hover:bg-blue-gray-50"
                >
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="flex items-center justify-between gap-2 font-bold leading-none opacity-70"
                  >
                    {head}{" "}
                    {index !== TABLE_HEAD.length - 1 && (
                      <ChevronUpDownIcon strokeWidth={2} className="h-4 w-4" />
                    )}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allUsers &&
              allUsers.map((Data) => {
                return (
                  <tr key={Data.user_id}>
                    <td className="p-4 border-b border-blue-gray-50">
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={
                            "https://www.scoliosis-rehabilitation.com/mymedia/2016/06/no-face.png"
                          }
                          size="sm"
                        />
                        <div className="flex flex-col">
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-bold"
                          >
                            {(Data?.first_name || "") +
                              " " +
                              (Data?.middle_name || "") +
                              " " +
                              (Data?.last_name || "")}
                          </Typography>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 border-b border-blue-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col">
                          <Typography
                            variant="medium"
                            color="blue-gray"
                            className="font-normal"
                          >
                            {Data.email}
                          </Typography>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 border-b border-blue-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col">
                          <Typography
                            variant="medium"
                            color="blue-gray"
                            className="font-normal"
                          >
                            [ {Data.roles.join(", ")} ]
                          </Typography>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 border-b border-blue-gray-50">
                      <div className="flex flex-col">
                        <Typography
                          variant="medium"
                          color="blue-gray"
                          className="font-normal"
                        >
                          <Chip
                            variant="ghost"
                            size="sm"
                            value={
                              Data.is_active == true ? "Enable" : "Disable"
                            }
                            color={Data.is_active == true ? "blue" : "red"}
                          />
                        </Typography>
                      </div>
                    </td>
                    <td className="p-4 border-b border-blue-gray-50">
                      <div className="flex flex-col">
                        <Typography
                          variant="medium"
                          color="blue-gray"
                          className="font-normal"
                        >
                          {new Date(Data.last_login).toLocaleString()}
                        </Typography>
                      </div>
                    </td>
                    <td className="p-4 border-b border-blue-gray-50">
                      <Tooltip content="Edit User">
                        <IconButton
                          variant="text"
                          disabled={Edit_Permission == true ? false : true}
                        >
                          <Link to={`/edit_user/` + Data.user_id}>
                            <PencilIcon className="h-4 w-4" />
                          </Link>
                        </IconButton>
                      </Tooltip>
                      <Tooltip content="Delete User">
                        <IconButton
                          variant="text"
                          className="bg-red-500/10 bg-red-500/10 active:bg-red-500/10"
                          onClick={() => UserDelete(Data.user_id)}
                          disabled={Delete_Permission == true ? false : true}
                        >
                          <TrashIcon className="h-4 w-4 text-red-500" />
                        </IconButton>
                      </Tooltip>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </CardBody>
      <CardFooter className="flex items-center justify-between border-t border-blue-gray-50 p-4">
        <Typography variant="small" color="blue-gray" className="font-normal">
          Page 1 of 10
        </Typography>
        <div className="flex gap-2">
          <Button variant="outlined" size="sm">
            Previous
          </Button>
          <Button variant="outlined" size="sm">
            Next
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};
export default User_view;
