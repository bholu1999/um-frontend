/* eslint-disable no-unused-vars */
import { useEffect, useState, useContext } from "react";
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
import AuthContext from "../../context/AuthContext";
import Axios from "../../middleware/Axios";

const TABLE_HEAD = ["Role Name", "Functionality", "Permissions", "Action"];

const Roles_view = () => {
  const [allroles, setAllRoles] = useState(null);
  const { userdata, activity_log_id } = useContext(AuthContext);

  useEffect(() => {
    RoleAll();
    console.log(activity_log_id)
  }, []);

  const RoleAll = async () => {
    try {
      const response = await Axios.get("/roles/allroles/");
      let RoleData = response.data;
      // RoleData = RoleData.filter(
      //   (data) => data.role_created_by == userdata[0].role_name
      // );
      setAllRoles(RoleData);
    } catch (err) {
      console.log(err);
    }
  };

  const RoleDelete = async (Id) => {
    try {
      const response = await Axios.delete(`/roles/role/${Id}/`);
      if (response) {
        const ActivityLogDetail = {
          activity_log_id: activity_log_id,
          action: "Delete",
          detail: `Role Delete with Name`,
        };
        const activity_log_detail_response = await Axios.post(
          "/users/add_user_activity_log_details/",
          ActivityLogDetail
        );
      }
      setAllRoles((pervRole) => pervRole.filter((role) => role.id !== Id));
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
      <CardHeader variant="gradient" color="gray" className="p-6 mr-8">
        <Typography variant="h6" color="white">
          Roles
        </Typography>
      </CardHeader>
      <CardHeader floated={false} shadow={false} className="rounded-none">
        {Add_Permission == true ? (
          <div className="flex items-center justify-end mr-5">
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <Link to="/roles">
                <Button className="flex items-center gap-3" size="sm">
                  <UserPlusIcon strokeWidth={2} className="h-6 w-4" /> Add Role
                </Button>
              </Link>
            </div>
          </div>
        ) : null}
        {/* <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <Tabs value="all" className="w-full md:w-max"></Tabs>
          <div className="w-full md:w-72">
            <Input
              label="Search"
              icon={<MagnifyingGlassIcon className="h-5 w-5" />}
            />
          </div>
        </div> */}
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
            {allroles &&
              allroles.map((Data) => {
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
                            {Data.role_name}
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
                          [ {Data.access_routes.join(", ")} ]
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
                          [ {Data.permissions.join(", ")} ]
                        </Typography>
                      </div>
                    </td>
                    <td className="p-4 border-b border-blue-gray-50">
                      <Tooltip content="Edit Role">
                        <IconButton
                          variant="text"
                          disabled={Edit_Permission == true ? false : true}
                        >
                          <Link to={`/edit_roles/` + Data.id}>
                            <PencilIcon className="h-4 w-4" />
                          </Link>
                        </IconButton>
                      </Tooltip>
                      <Tooltip content="Delete Role">
                        <IconButton
                          variant="text"
                          className="bg-red-500/10 bg-red-500/10 active:bg-red-500/10"
                          onClick={() => RoleDelete(Data.id)}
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
export default Roles_view;
