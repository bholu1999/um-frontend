import { useEffect, useState, useContext } from "react";
import { MultiSelect } from "react-multi-select-component";
import {
  Card,
  Input,
  Button,
  Typography,
  CardHeader,
} from "@material-tailwind/react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthContext from "../../context/AuthContext";
import Axios from "../../middleware/Axios";

const Edit_roles = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [AccessRoutesData, setAccessRoutesData] = useState([]);
  const [PermissionsData, setPermissionsData] = useState([]);
  const [access_selected, setAccessSelected] = useState([]);
  const [permissions_selected, setPermissionsSelected] = useState([]);
  const [role_name, setRoleName] = useState("");
  const [errors, setErrors] = useState({});
  const { userdata, activity_log_id } = useContext(AuthContext);

  const AccessRoutes = AccessRoutesData.map((ar_data) => ({
    label: ar_data.route_name,
    value: ar_data.route_name,
  }));

  const Permissions = PermissionsData.map((per_data) => ({
    label: per_data.permissions,
    value: per_data.permissions,
  }));

  useEffect(() => {
    AccessData();
    PermissionData();
    RoleData();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!role_name) newErrors.role_name = "Role Name is required";
    if (access_selected.length == 0)
      newErrors.AccessErr = "Selecting Access is required";
    if (permissions_selected.length == 0)
      newErrors.PermissionsErr = "Selecting Permissions is required";
    return newErrors;
  };

  const AccessData = async () => {
    try {
      const response = await Axios.get("/roles/access_route/");
      let RouteData = response.data;
      RouteData = RouteData.filter(
        (data) => data.access == userdata[0].role_name
      );
      setAccessRoutesData(RouteData);
    } catch (err) {
      console.log(err);
    }
  };

  const PermissionData = async () => {
    try {
      const response = await Axios.get("/roles/permissions/");
      setPermissionsData(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const RoleData = async () => {
    try {
      const response = await Axios.get(`/roles/role/${id}`);
      setRoleName(response.data.role_name);
      setAccessSelected(
        response.data.access_routes.map((ar_data) => ({
          label: ar_data,
          value: ar_data,
        }))
      );
      setPermissionsSelected(
        response.data.permissions.map((ar_data) => ({
          label: ar_data,
          value: ar_data,
        }))
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return false;
    } else {
      const formData = {
        role_name: role_name,
        access_routes: access_selected.map((option) => option.value),
        permissions: permissions_selected.map((option) => option.value),
      };

      try {
        const response = await Axios.put(`/roles/role/${id}/`, formData);
        if (response) {
          const ActivityLogDetail = {
            activity_log_id: activity_log_id,
            action: "Update",
            detail: `Role Update with Name`,
          };
          const activity_log_detail_response = await Axios.post(
            "/users/add_user_activity_log_details/",
            ActivityLogDetail
          );
        }
        toast.success(response.data.message);
        setTimeout(() => {
          navigate("/roles_view");
        }, 3000);
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <Card color="white" shadow={true} className="mt-10">
      <CardHeader variant="gradient" color="gray" className="mb-8 p-6">
        <Typography variant="h6" color="white">
          Edit Role
        </Typography>
      </CardHeader>
      <form className="mt-5 ml-10 mb-2 max-w-screen" onSubmit={handleUpdate}>
        <div className="flex flex-col gap-8 md:flex-row md:gap-16 mr-10">
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Role Name
            </Typography>
            <div className="mt-2">
              <Input
                label="Role Name"
                value={role_name}
                onChange={(e) => setRoleName(e.target.value)}
              />
              {errors.role_name && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.role_name}
                </p>
              )}
            </div>
          </div>
          <div className="basis-full md:basis-1/3 max-w-64">
            <Typography variant="h6" color="blue-gray">
              Functionality
            </Typography>
            <div className="mt-2">
              <MultiSelect
                options={AccessRoutes}
                value={access_selected}
                onChange={setAccessSelected}
                labelledBy={"Select"}
                isCreatable={true}
              />
              {errors.AccessErr && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.AccessErr}
                </p>
              )}
            </div>
          </div>
          <div className="basis-full md:basis-1/3 max-w-64">
            <Typography variant="h6" color="blue-gray">
              Permissions
            </Typography>
            <div className="mt-2">
              <MultiSelect
                options={Permissions}
                value={permissions_selected}
                onChange={setPermissionsSelected}
                labelledBy={"Select"}
                isCreatable={true}
              />
              {errors.PermissionsErr && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.PermissionsErr}
                </p>
              )}
            </div>
          </div>
        </div>
        <Button className="mt-8 mb-4" type="submit">
          Update Role
        </Button>
      </form>
    </Card>
  );
};

export default Edit_roles;
