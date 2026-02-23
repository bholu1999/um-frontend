/* eslint-disable no-unused-vars */
import { useEffect, useState, useContext } from "react";
import AuthContext from "../../context/AuthContext";
import Axios from "../../middleware/Axios";
import { ChevronUpDownIcon } from "@heroicons/react/24/outline";
import { UserPlusIcon } from "@heroicons/react/24/solid";
import {
  Card,
  CardHeader,
  Typography,
  Button,
  CardBody,
  Chip,
  CardFooter,
  Avatar,
  Switch,
} from "@material-tailwind/react";
import { toast } from "react-toastify";

const TABLE_HEAD = ["User Name", "User Email", "Status", "Last Login"];

const User_status = () => {
  const [allUsers, setAllUsers] = useState(null);
  const { userdata, activity_log_id } = useContext(AuthContext);
  const [switches, setSwitches] = useState({});

  useEffect(() => {
    UserAll();
  }, []);

  const UserAll = async () => {
    try {
      const response = await Axios.get("/users/alluserstatus/");
      let UserData = response.data;

      setAllUsers(UserData);
    } catch (err) {
      console.log(err);
    }
  };

  const handleToggle = (id) => {
    setSwitches((prevSwitches) => ({
      ...prevSwitches,
      [id]: !prevSwitches[id],
    }));
  };

  const onUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.put("/users/userstatus_update/", switches);
      if (response) {
        const ActivityLogDetail = {
          activity_log_id: activity_log_id,
          action: "Update",
          detail: `User Update Status with`,
        };
        const activity_log_detail_response = await Axios.post(
          "/users/add_user_activity_log_details/",
          ActivityLogDetail
        );
      }
      toast.success(response.data.message);
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    } catch (err) {
      toast.error(err.response.data.detail);
    }
  };

  return (
    <Card className="h-full w-full mt-10">
      <CardHeader variant="gradient" color="gray" className="p-6 mr-8">
        <Typography variant="h6" color="white">
          User Status
        </Typography>
      </CardHeader>
      <CardHeader floated={false} shadow={false} className="rounded-none">
        <div className="flex items-center justify-end mr-5">
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <Button
              className="flex items-center gap-3"
              size="sm"
              onClick={onUpdate}
            >
              <UserPlusIcon strokeWidth={2} className="h-6 w-4" /> Update Status
            </Button>
          </div>
        </div>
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
                  <tr key={Data.id}>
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
                            {Data.first_name +
                              " " +
                              (Data.middle_name ? Data.middle_name : "") +
                              " " +
                              (Data.last_name ? Data.last_name : "")}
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
                            icon={
                              <Switch
                                checked={
                                  switches[Data.id] !== undefined
                                    ? switches[Data.id]
                                    : Data.is_active
                                }
                                onChange={() => handleToggle(Data.id)}
                              />
                            }
                            style={{ paddingLeft: "30px" }}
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
                          {Data.last_login
                            ? new Date(Data.last_login).toLocaleString()
                            : "-"}
                        </Typography>
                      </div>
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
export default User_status;
