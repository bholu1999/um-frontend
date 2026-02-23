import { useEffect, useState, useContext } from "react";
import {
  Card,
  CardHeader,
  Typography,
  Button,
  CardBody,
  CardFooter,
  IconButton,
  Tooltip,
} from "@material-tailwind/react";
import { MultiSelect } from "react-multi-select-component";
import Axios from "../../middleware/Axios";
import { toast } from "react-toastify";
import { TrashIcon } from "@heroicons/react/24/solid";
import { ChevronUpDownIcon } from "@heroicons/react/24/outline";
import AuthContext from "../../context/AuthContext";

const TABLE_HEAD = ["User Name", "Roles", "Expiration Time ", "Action"];

const Assign_roles = () => {
  const [allroles, setAllRoles] = useState(null);
  const [RoleSelected, setRoleSelected] = useState([]);
  const [UserSelected, setUserSelected] = useState([]);
  const [allUsers, setAllUsers] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [allUserRolewithExpire, setAllUserRolewithExpire] = useState(null);
  const { userdata, activity_log_id } = useContext(AuthContext);

  useEffect(() => {
    RoleAll();
    UserAll();
    UserRoleAllwithExpires();
  }, []);

  const RoleAll = async () => {
    try {
      const response = await Axios.get("/roles/allroles/");
      let RoleData = response.data;
      setAllRoles(RoleData);
    } catch (err) {
      console.log(err);
    }
  };
  const UserAll = async () => {
    try {
      const response = await Axios.get("/users/alluserstatus/");
      let UserData = response.data;
      console.log(UserData);
      setAllUsers(UserData);
    } catch (err) {
      console.log(err);
    }
  };

  const UserRoleAllwithExpires = async () => {
    try {
      const response = await Axios.get("/users/alluser_role_with_expire/");
      let UserRoleData = response.data;
      setAllUserRolewithExpire(UserRoleData);
    } catch (err) {
      console.log(err);
    }
  };

  const RoleSelect =
    allroles &&
    allroles.map((ar_data) => ({
      label: ar_data.role_name,
      value: ar_data.id,
    }));

  const UserSelect =
    allUsers &&
    allUsers.map((user_data) => ({
      label:
        (user_data?.first_name || "") +
        " " +
        (user_data?.middle_name || "") +
        " " +
        (user_data?.last_name || ""),
      value: user_data.id,
    }));

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const UserData = {
      role_ids: RoleSelected.map((option) => option.value),
      user_ids: UserSelected.map((option) => option.value),
      expiration_time: selectedDate,
    };
    console.log(UserData);
    try {
      const response = await Axios.post(
        "/users/assign_role_with_expire_date/",
        UserData
      );
      if (response) {
        const ActivityLogDetail = {
          activity_log_id: activity_log_id,
          action: "Create",
          detail: `Role Assign with Name`,
        };
        const activity_log_detail_response = await Axios.post(
          "/users/add_user_activity_log_details/",
          ActivityLogDetail
        );
      }
      toast.success(response.data.message);
      window.location.reload();
    } catch (err) {
      toast.success(err.response.data.detail);
    }
  };
  const RoleAssingnDelete = async (Id) => {
    try {
      const response = await Axios.delete(`/users/assign_user_role/${Id}/`);
      toast.success(response.data.detail);
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      <Card color="white" shadow={true} className="mt-10">
        <CardHeader variant="gradient" color="gray" className="mb-8 mr-8 p-6">
          <Typography variant="h6" color="white">
            Roles Assign
          </Typography>
        </CardHeader>
        <form className="ml-10 mb-2 max-w-screen" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-8 md:flex-row md:gap-16 mr-10">
            <div className="basis-full md:basis-1/3">
              <Typography variant="h6" color="blue-gray">
                Select User
              </Typography>
              <div className="mt-2">
                <MultiSelect
                  options={UserSelect ? UserSelect : []}
                  value={UserSelected}
                  onChange={setUserSelected}
                  labelledBy={"Select"}
                  isCreatable={true}
                />
              </div>
            </div>
            <div className="basis-full md:basis-1/3 max-w-64">
              <Typography variant="h6" color="blue-gray">
                Select Role
              </Typography>
              <div className="mt-2">
                <MultiSelect
                  options={RoleSelect ? RoleSelect : []}
                  value={RoleSelected}
                  onChange={setRoleSelected}
                  labelledBy={"Select"}
                  isCreatable={true}
                />
              </div>
            </div>
            <div className="basis-full md:basis-1/3 max-w-64">
              <Typography variant="h6" color="blue-gray">
                Role Valid Upto
              </Typography>
              <div className="mt-2">
                <div className="flex items-center space-x-4">
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    className="py-2 px-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>
          <Button className="mt-8 mb-4" type="submit">
            Submit
          </Button>
        </form>
      </Card>
      <Card className="h-full w-full mt-10">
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
                        <ChevronUpDownIcon
                          strokeWidth={2}
                          className="h-4 w-4"
                        />
                      )}
                    </Typography>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allUserRolewithExpire &&
                allUserRolewithExpire.map((Data) => {
                  return (
                    <tr key={name}>
                      <td className="p-4 border-b border-blue-gray-50">
                        <div className="flex items-center gap-3">
                          {/* <Avatar src={img} alt={name} size="sm" /> */}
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
                        <div className="flex flex-col">
                          <Typography
                            variant="medium"
                            color="blue-gray"
                            className="font-normal"
                          >
                            <ul>
                              {Data?.roles.map((role) => (
                                <li key={role.user_role_id}>
                                  {role.role_name}
                                </li>
                              ))}
                            </ul>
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
                            <ul>
                              {Data?.roles.map((role) => (
                                <li key={role.user_role_id}>
                                  {new Date(
                                    role.expiration_time
                                  ).toLocaleDateString()}
                                </li>
                              ))}
                            </ul>
                          </Typography>
                        </div>
                      </td>
                      <td className="p-4 border-b border-blue-gray-50">
                        <Tooltip content="Delete Role">
                          <IconButton
                            variant="text"
                            className="bg-red-500/10 bg-red-500/10 active:bg-red-500/10"
                            onClick={() =>
                              RoleAssingnDelete(Data.roles[0].user_role_id)
                            }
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
    </>
  );
};
export default Assign_roles;
