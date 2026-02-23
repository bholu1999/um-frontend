/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import Axios from "../../middleware/Axios";
import {
  Card,
  Input,
  Button,
  Typography,
  CardHeader,
} from "@material-tailwind/react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const User_Profile = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    UserData();
  }, []);

  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    email: "",
  });

  const validate = () => {
    const newErrors = {};
    if (!formData.first_name) newErrors.first_name = "First Name is required";
    if (!formData.last_name) newErrors.last_name = "Last Name is required";
    if (!formData.organisation || formData.organisation.length < 3)
      newErrors.organisation = "Atleast 3 Letters required";
    if (!formData.department || formData.department.length < 3)
      newErrors.department = "Atleast 3 Letters required";
    if (!formData.job_title || formData.job_title.length < 3)
      newErrors.job_title = "Atleast 3 Letters required";
    if (
      !formData.mobile ||
      formData.mobile.length < 10 ||
      formData.mobile.length > 13
    )
      newErrors.mobile =
        "Mobile number must be between 10 and 13 digits and contain only numbers";
    if (
      !formData.work_phone ||
      formData.work_phone.length < 10 ||
      formData.work_phone.length > 13
    )
      newErrors.work_phone =
        "Mobile number must be between 10 and 13 digits and contain only numbers";
    if (!formData.address || formData.address.length < 5)
      newErrors.address = "Atleast 5 Letters required";
    if (
      !formData.pin_code ||
      formData.pin_code.length < 6 ||
      formData.pin_code.length > 6
    ) {
      newErrors.pin_code = "Pin code must be exactly 6 digits";
    }
    return newErrors;
  };

  const UserData = async () => {
    try {
      const response = await Axios.get(`/users/oneuser/${id}/`);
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
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return false;
    } else {
      try {
        const response = await Axios.put(`/users/user/${id}/`, formData);
        toast.success(response.data.message);
        setTimeout(() => {
          navigate("/");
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
          Profile
        </Typography>
      </CardHeader>
      <form className="ml-10 mb-2 max-w-screen" onSubmit={handleUpdate}>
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
                disabled
              />
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Display Name
            </Typography>
            <div className="mt-2">
              <Input
                label="Display Name"
                name="display_name"
                value={formData.first_name + " " + formData.last_name}
                onChange={handleChange}
                disabled
              />
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Organisation
            </Typography>
            <div className="mt-2">
              <Input
                label="Enter Organisation"
                name="organisation"
                value={formData.organisation}
                onChange={handleChange}
              />
              {errors.organisation && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.organisation}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8 md:flex-row md:gap-16 mr-10 mt-5">
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Department
            </Typography>
            <div className="mt-2">
              <Input
                label="Enter Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
              />
              {errors.department && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.department}
                </p>
              )}
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Job Title
            </Typography>
            <div className="mt-2">
              <Input
                label="Job Title"
                name="job_title"
                value={formData.job_title}
                onChange={handleChange}
              />
              {errors.job_title && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.job_title}
                </p>
              )}
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Mobile
            </Typography>
            <div className="mt-2">
              <Input
                label="Enter Mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
              />
              {errors.mobile && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.mobile}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8 md:flex-row md:gap-16 mr-10 mt-5">
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Work Phone
            </Typography>
            <div className="mt-2">
              <Input
                label="Work Phone"
                name="work_phone"
                value={formData.work_phone}
                onChange={handleChange}
              />
              {errors.work_phone && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.work_phone}
                </p>
              )}
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Address
            </Typography>
            <div className="mt-2">
              <Input
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.address}
                </p>
              )}
            </div>
          </div>
          <div className="basis-full md:basis-1/3">
            <Typography variant="h6" color="blue-gray">
              Pin Code
            </Typography>
            <div className="mt-2">
              <Input
                label="Enter Pin Code"
                name="pin_code"
                value={formData.pin_code}
                onChange={handleChange}
              />
              {errors.pin_code && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.pin_code}
                </p>
              )}
            </div>
          </div>
        </div>
        <Button className="mt-8 mb-4" type="submit">
          Update Profile
        </Button>
      </form>
    </Card>
  );
};

export default User_Profile;
