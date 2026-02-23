import { useEffect, useState, useContext } from "react";
import { MultiSelect } from "react-multi-select-component";
import {
  Card,
  Input,
  Button,
  Typography,
  CardHeader,
} from "@material-tailwind/react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import Axios from "../../middleware/Axios";

function generateStrongPassword(length = 12) {
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "@#$&?";
  const allCharacters = lowercase + uppercase + numbers + symbols;

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allCharacters.length);
    password += allCharacters[randomIndex];
  }

  return password;
}

const Users = () => {
  const navigate = useNavigate();
  const { userdata } = useContext(AuthContext);

  useEffect(() => {
    RoleAll();
  }, []);

  const [allroles, setAllRoles] = useState(null);
  const [RoleSelected, setRoleSelected] = useState([]);
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [selectedDate, setSelectedDate] = useState("");

  const validate = () => {
    const newErrors = {};
    if (!formData.first_name) newErrors.first_name = "First Name is required";
    if (!formData.last_name) newErrors.last_name = "Last Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is not valid";
    }
    if (RoleSelected.length == 0) newErrors.role = "Selecting Role is required";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return false;
    } else {
      const UserData = {
        ...formData,
        role_ids: RoleSelected.map((option) => option.value),
        expiration_time: selectedDate ? selectedDate : null,
      };
      try {
        const response = await Axios.post("/users/add_user/", UserData);
        toast.success(response.data.message);
        setTimeout(() => {
          navigate("/users_view");
        }, 3000);
      } catch (err) {
        toast.error(err.response.data.detail);
      }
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

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  return (
    <Card color="white" shadow={true} className="mt-10">
      <CardHeader variant="gradient" color="gray" className="mb-8 p-6">
        <Typography variant="h6" color="white">
          Add User
        </Typography>
      </CardHeader>
      <form className="mt-5 ml-10 mb-2 max-w-screen" onSubmit={handleSubmit}>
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
              {errors.first_name && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.first_name}
                </p>
              )}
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
              {errors.last_name && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.last_name}
                </p>
              )}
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
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.email}
                </p>
              )}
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
              {errors.role && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.role}
                </p>
              )}
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Expire Date
            </Typography>
            <div className="mt-2">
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
        </div>
        <div className="flex flex-col gap-8 md:flex-row md:gap-16 mr-10 mt-5">
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Password
            </Typography>
            <div className="mt-2">
              <Input
                label="password"
                name="password"
                value={(formData.password = generateStrongPassword())}
                disabled
              />
            </div>
          </div>
        </div>
        <Button className="mt-8 mb-4" type="submit">
          Add User
        </Button>
      </form>
    </Card>
  );
};

export default Users;
