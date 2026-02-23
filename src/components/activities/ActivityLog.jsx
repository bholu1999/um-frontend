/* eslint-disable no-unused-vars */
import { useEffect, useState, useContext } from "react";
import { ChevronUpDownIcon } from "@heroicons/react/24/outline";
import {
  Card,
  CardHeader,
  Typography,
  Button,
  CardBody,
  CardFooter,
} from "@material-tailwind/react";
import AuthContext from "../../context/AuthContext";
import Axios from "../../middleware/Axios";

const TABLE_HEAD = [
  "User Name",
  "User Email",
  "Action",
  "Detail",
  "IP",
  "Login Time",
  "Performed At",
];

const ActivityLog = () => {
  const [allActivity, setAllActivity] = useState(null);
  const { userdata } = useContext(AuthContext);
  useEffect(() => {
    Activities_All();
  }, []);

  const Activities_All = async () => {
    try {
      const response = await Axios.get("/users/all_activity_log_details/");
      let ActivityData = response.data;
      console.log(ActivityData);
      setAllActivity(ActivityData);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Card className="h-full w-full mt-10">
      <CardHeader variant="gradient" color="gray" className="p-6 mr-8">
        <Typography variant="h6" color="white">
          User Activity Log
        </Typography>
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
            {allActivity &&
              allActivity.map((Data) => {
                return (
                  <tr key={name}>
                    <td className="p-4 border-b border-blue-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col">
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-bold"
                          >
                            {Data.user.first_name + " " + Data.user.last_name}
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
                          {Data.user.email}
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
                          {Data.activity_log_detail.action}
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
                          {Data.activity_log_detail.detail}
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
                          {Data.activity_log.ip_address}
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
                          {Data.activity_log.login_time}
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
                          {Data.activity_log_detail.performed_at}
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
export default ActivityLog;
