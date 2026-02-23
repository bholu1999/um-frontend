import { useState } from "react";
import {
  Card,
  Input,
  Button,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";
import { EyeSlashIcon, EyeIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Axios from "../middleware/Axios";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: "",
    email: "",
    password: "",
  });
  const [passwordShown, setPasswordShown] = useState(false);
  const [confirmpasswordShown, setConfirmPasswordShown] = useState(false);
  const togglePasswordVisiblity = () => setPasswordShown((cur) => !cur);
  const toggleConfirmPasswordVisiblity = () =>
    setConfirmPasswordShown((cur) => !cur);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.first_name)
      newErrors.first_nameErr = "First Name is required";
    if (!formData.email) newErrors.emailErr = "Email is required";
    if (!formData.password) newErrors.passwordErr = "Password is required";
    if (!formData.confirm_password)
      newErrors.confirm_passwordErr = "Confirm Password is required";
    if (formData.password !== formData.confirm_password)
      newErrors.passwordnot_matchedErr = "Password Not Matched";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return false;
    } else {
      try {
        const response = await Axios.post("/users/add_user/", formData);
        toast.success(response.data.message);
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } catch (err) {
        toast.error(err.response.data.detail);
      }
    }
  };

  return (
    <>
      <section className="px-8">
        <div className="container mx-auto h-screen grid place-items-center">
          <Card
            shadow={true}
            floated={true}
            className="md:px-5 md:py-3 py-0 border border-gray-300"
          >
            <CardHeader
              color="gray"
              floated={true}
              shadow={true}
              className="m-0 grid place-items-center px-32 py-16 text-center"
            >
              <Typography variant="h5" color="white">
                SIGN UP
              </Typography>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <Input
                    label="First Name"
                    value={formData.first_name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        first_name: e.target.value,
                      })
                    }
                  />
                  {errors.first_nameErr && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                      <span className="font-medium">Oops! </span>
                      {errors.first_nameErr}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    label="User Email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                  />
                  {errors.emailErr && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                      <span className="font-medium">Oops! </span>
                      {errors.emailErr}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    label="Password"
                    size="lg"
                    placeholder="********"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        password: e.target.value,
                      })
                    }
                    type={passwordShown ? "text" : "password"}
                    icon={
                      <i onClick={togglePasswordVisiblity}>
                        {passwordShown ? (
                          <EyeIcon className="h-5 w-5" />
                        ) : (
                          <EyeSlashIcon className="h-5 w-5" />
                        )}
                      </i>
                    }
                  />
                  {errors.passwordErr && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                      <span className="font-medium">Oops! </span>
                      {errors.passwordErr}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    label="Confirm Password"
                    size="lg"
                    placeholder="********"
                    value={formData.confirm_password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        confirm_password: e.target.value,
                      })
                    }
                    type={confirmpasswordShown ? "text" : "password"}
                    icon={
                      <i onClick={toggleConfirmPasswordVisiblity}>
                        {confirmpasswordShown ? (
                          <EyeIcon className="h-5 w-5" />
                        ) : (
                          <EyeSlashIcon className="h-5 w-5" />
                        )}
                      </i>
                    }
                  />
                  {errors.confirm_passwordErr && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                      <span className="font-medium">Oops! </span>
                      {errors.confirm_passwordErr}
                    </p>
                  )}
                  {errors.passwordnot_matchedErr && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                      <span className="font-medium">Oops! </span>
                      {errors.passwordnot_matchedErr}
                    </p>
                  )}
                </div>
                <Button type="submit" size="lg" color="gray" fullWidth>
                  register
                </Button>
              </form>
            </CardBody>
          </Card>
        </div>
      </section>
    </>
  );
};

export default Register;
