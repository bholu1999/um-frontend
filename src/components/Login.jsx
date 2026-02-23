import { useContext, useState } from "react";
import {
  Card,
  Input,
  Button,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";
import { EyeSlashIcon, EyeIcon } from "@heroicons/react/24/solid";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [passwordShown, setPasswordShown] = useState(false);
  const togglePasswordVisiblity = () => setPasswordShown((cur) => !cur);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!credentials.email) newErrors.emailErr = "Email is required";
    if (!credentials.password) newErrors.passwordErr = "Password is required";
    return newErrors;
  };

  const { login } = useContext(AuthContext);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return false;
    } else {
      const res = await login(credentials, navigate);
      toast.error(res.response.data.detail);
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
                SIGN IN
              </Typography>
            </CardHeader>
            <CardBody>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 md:mt-12"
              >
                <div>
                  <Input
                    label="Username"
                    name="username"
                    value={credentials.email}
                    onChange={(e) =>
                      setCredentials({
                        ...credentials,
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
                    name="password"
                    size="lg"
                    placeholder="********"
                    value={credentials.password}
                    onChange={(e) =>
                      setCredentials({
                        ...credentials,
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
                <Button type="submit" size="lg" color="gray" fullWidth>
                  continue
                </Button>
                <div className="flex justify-end">
                  <Typography
                    as="a"
                    href="#"
                    color="blue-gray"
                    variant="small"
                    className="font-medium"
                  >
                    Forgot password
                  </Typography>
                </div>
                <Typography
                  variant="small"
                  color="gray"
                  className="!mt-4 text-center font-normal"
                >
                  Not registered?{"  "}
                  <Link to="/register">
                    <a className="font-medium text-gray-900">Create account</a>
                  </Link>
                </Typography>
              </form>
            </CardBody>
          </Card>
        </div>
      </section>
    </>
  );
};

export default Login;
