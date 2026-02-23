import { useLocation, Link } from "react-router-dom";
import { useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import {
  Navbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Avatar,
  Card,
  CardHeader,
  CardBody,
  Dialog,
  Input,
  CardFooter,
} from "@material-tailwind/react";
import {
  UserCircleIcon,
  ChevronDownIcon,
  PowerIcon,
} from "@heroicons/react/24/solid";
import { toast } from "react-toastify";
import Axios from "../middleware/Axios";

const DashboardNavbar = () => {
  const { logout } = useContext(AuthContext);
  const { pathname } = useLocation();
  const [layout] = pathname.split("/").filter((el) => el !== "");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const { userdata } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen((cur) => !cur);
  const [formData, setFormData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.current_password)
      newErrors.currPassErr = "Current Password is required";
    if (!formData.new_password)
      newErrors.newPassErr = "New Password is required";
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
        const passData = {
          ...formData,
          user_id: userdata[0].user_id,
        };
        const response = await Axios.post("/users/change_password/", passData);
        toast.success(response.data.message);
        localStorage.removeItem("token");
        delete Axios.defaults.headers.common["Authorization"];
        setTimeout(() => {
          window.location.reload();
        }, 3000);
      } catch (err) {
        toast.error(err.response.data.detail);
      }
    }
  };
  return (
    <>
      <Navbar
        color={"transparent"}
        className={`py-0 rounded-xl transition-all sticky z-40 shadow-md shadow-blue-gray-500/5`}
        fullWidth
      >
        <div className="flex flex-col-reverse justify-between gap-6 md:flex-row md:items-center">
          <div className="capitalize">
            <Link to={`/${layout}`}>
              <Typography
                variant="small"
                color="blue-gray"
                className="font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100"
              ></Typography>
            </Link>
            <Typography
              variant="small"
              color="blue-gray"
              className="font-normal"
            ></Typography>
            <Typography variant="h6" color="blue-gray"></Typography>
          </div>
          <div className="flex items-center ml-auto">
            <IconButton
              variant="text"
              color="blue-gray"
              className="grid xl:hidden"
            ></IconButton>
            <Menu
              open={isMenuOpen}
              handler={setIsMenuOpen}
              placement="bottom-end"
            >
              <MenuHandler>
                <Button
                  variant="text"
                  color="blue-gray"
                  className="flex items-center gap-1 rounded-full py-0.5 pr-2 pl-0.5 lg:ml-auto"
                >
                  <Avatar
                    variant="circular"
                    size="sm"
                    alt="tania andrew"
                    className="border border-gray-900 p-0.5"
                    src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1480&q=80"
                  />
                  <ChevronDownIcon
                    strokeWidth={2.5}
                    className={`h-3 w-3 transition-transform ${
                      isMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </Button>
              </MenuHandler>
              <MenuList className="p-1">
                <MenuItem
                  onClick={closeMenu}
                  className={`flex items-center gap-2 rounded`}
                >
                  <Card shadow={false} floated={false} className="">
                    <CardHeader
                      color="white"
                      floated={false}
                      shadow={false}
                      className="m-0 grid place-items-center px-1 py-1 text-center"
                    >
                      <Typography
                        variant="h6"
                        className="text-sm"
                        color="black"
                      >
                        {userdata[0]?.first_name +
                          " " +
                          userdata[0]?.middle_name +
                          " " +
                          userdata[0]?.last_name}
                      </Typography>
                      <Typography className="text-sm">
                        {userdata[0]?.role_name}
                      </Typography>
                      <Typography className="text-sm">
                        {new Date(userdata[0]?.last_login).toLocaleString()}
                      </Typography>
                    </CardHeader>
                  </Card>
                </MenuItem>
                <Link to={`/user_profile/` + userdata[0]?.user_id}>
                  <MenuItem
                    onClick={closeMenu}
                    className={`flex items-center gap-2 rounded`}
                  >
                    <UserCircleIcon className={`h-4 w-4`} strokeWidth={2} />
                    <Typography
                      as="span"
                      variant="small"
                      className="font-normal"
                      color={"inherit"}
                    >
                      {"My Profile"}
                    </Typography>
                  </MenuItem>
                </Link>
                <MenuItem
                  onClick={handleOpen}
                  className={`flex items-center gap-2 rounded`}
                >
                  <UserCircleIcon className={`h-4 w-4`} strokeWidth={2} />
                  <Typography
                    as="span"
                    variant="small"
                    className="font-normal"
                    color={"inherit"}
                  >
                    {"Change Password"}
                  </Typography>
                </MenuItem>
                <Link to="/">
                  <MenuItem
                    // onClick={closeMenu}
                    className={`flex items-center gap-2 rounded hover:bg-red-500/10 focus:bg-red-500/10 active:bg-red-500/10`}
                    onClick={logout}
                  >
                    <PowerIcon
                      className={`h-4 w-4 text-red-500`}
                      strokeWidth={2}
                    />
                    <Typography
                      as="span"
                      variant="small"
                      className="font-normal"
                      color={"red"}
                    >
                      {"Log Out"}
                    </Typography>
                  </MenuItem>
                </Link>
              </MenuList>
            </Menu>
          </div>
        </div>
      </Navbar>
      <Dialog
        size="xs"
        open={open}
        handler={handleOpen}
        className="bg-transparent shadow-none"
      >
        <Card className="mx-auto w-full max-w-[24rem]">
          <form onSubmit={handleSubmit}>
            <CardBody className="flex flex-col gap-4">
              <Typography variant="h4" color="blue-gray">
                Change Password
              </Typography>
              <Typography className="-mb-2" variant="h6">
                Current Password
              </Typography>
              <Input
                label="Password"
                size="lg"
                value={formData.current_password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    current_password: e.target.value,
                  })
                }
              />
              {errors.currPassErr && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.currPassErr}
                </p>
              )}
              <Typography className="-mb-2" variant="h6">
                New Password
              </Typography>
              <Input
                label="New Password"
                size="lg"
                value={formData.new_password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    new_password: e.target.value,
                  })
                }
              />
              {errors.newPassErr && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  <span className="font-medium">Oops! </span>
                  {errors.newPassErr}
                </p>
              )}
              <Typography className="-mb-2" variant="h6">
                Confirm New Password
              </Typography>
              <Input
                label="Confirm New Password"
                size="lg"
                value={formData.confirm_password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirm_password: e.target.value,
                  })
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
            </CardBody>
            <CardFooter className="pt-0">
              <Button type="submit" variant="gradient" fullWidth>
                Submit
              </Button>
            </CardFooter>
          </form>
        </Card>
      </Dialog>
    </>
  );
};
export default DashboardNavbar;
