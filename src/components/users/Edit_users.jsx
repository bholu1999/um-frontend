import { useEffect, useState, useContext } from "react";
import { MultiSelect } from "react-multi-select-component";
import Axios from "../../middleware/Axios";
import {
  Card,
  Input,
  Button,
  Typography,
  CardHeader,
} from "@material-tailwind/react";
import { useParams, useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import { toast } from "react-toastify";

const Edit_User = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { userdata, activity_log_id } = useContext(AuthContext);

  useEffect(() => {
    RoleAll();
    UserData();
  }, []);

  const [allroles, setAllRoles] = useState(null);
  const [RoleSelected, setRoleSelected] = useState([]);
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    email: "",
  });

  const UserData = async () => {
    try {
      const response = await Axios.get(`/users/oneuser/${id}`);
      setFormData(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const UserData = {
      ...formData,
      role_ids: RoleSelected.map((option) => option.value),
    };

    try {
      const response = await Axios.put(`/users/user/${id}/`, UserData);
      if (response) {
        const ActivityLogDetail = {
          activity_log_id: activity_log_id,
          action: "Update",
          detail: `User Update with Name`,
        };
        const activity_log_detail_response = await Axios.post(
          "/users/add_user_activity_log_details/",
          ActivityLogDetail
        );
      }
      toast.success(response.data.message);
      setTimeout(() => {
        navigate("/users_view");
      }, 3000);
    } catch (err) {
      console.log(err);
    }
  };

  const RoleAll = async () => {
    try {
      const response = await Axios.get("/roles/allroles/");
      let RoleData = response.data;
      RoleData = RoleData.filter(
        (data) => data.role_created_by == userdata[0].role_name
      );
      setAllRoles(RoleData);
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

  return (
    <Card color="white" shadow={true} className="mt-10">
      <CardHeader variant="gradient" color="gray" className="mb-8 p-6">
        <Typography variant="h6" color="white">
          Edit User
        </Typography>
      </CardHeader>
      <form className="mt-5 ml-10 mb-2 max-w-screen" onSubmit={handleUpdate}>
        <div className="flex flex-col gap-8 md:flex-row md:gap-16 mr-10">
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              First Name
            </Typography>
            <div className="mt-2">
              <Input
                label="First Name"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Middle Name
            </Typography>
            <div className="mt-2">
              <Input
                label="Middle Name"
                name="middle_name"
                value={formData.middle_name}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Last Name
            </Typography>
            <div className="mt-2">
              <Input
                label="Last Name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8 md:flex-row md:gap-16 mr-10 mt-5">
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              User Email
            </Typography>
            <div className="mt-2">
              <Input
                label="Enter Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled
              />
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Assign Roles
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
        </div>
        <Button className="mt-8 mb-4" type="submit">
          Update User
        </Button>
      </form>
    </Card>
  );
};

export default Edit_User;
