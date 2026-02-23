import { useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router-dom";
import {
  List,
  Card,
  CardHeader,
  ListItem,
  Accordion,
  Typography,
  AccordionBody,
  ListItemPrefix,
} from "@material-tailwind/react";
import {
  UserGroupIcon,
  Square2StackIcon,
  RectangleGroupIcon,
  UserIcon,
} from "@heroicons/react/24/solid";
import { ChevronDownIcon, Bars3Icon } from "@heroicons/react/24/outline";

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const [open, setOpen] = useState(0);
  const { userdata } = useContext(AuthContext);
  const [Access, setAccess] = useState({
    Roles: false,
    Users: false,
    Tester: false,
    Developer: false,
  });

  Access.Roles = userdata.some((item) => item.access_routes.includes("Roles"));
  Access.Users = userdata.some((item) => item.access_routes.includes("Users"));
  Access.Tester = userdata.some((item) =>
    item.access_routes.includes("Tester")
  );
  Access.Developer = userdata.some((item) =>
    item.access_routes.includes("Developer")
  );
  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  const LIST_ITEM_STYLES =
    "text-gray-300 hover:text-white focus:text-white active:text-white hover:bg-opacity-20 focus:bg-opacity-20 active:bg-opacity-20";
  return (
    <>
      <button
        onClick={toggleSidebar}
        className={`fixed top-0 z-50 p-2 ml-5 bg-gray-800 text-white transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-72" : "translate-x-0"
        }`}
      >
        <Bars3Icon className="h-6 w-6" />
      </button>
      <aside
        className={`fixed inset-y-0 z-50 h-full w-72 transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Card
          color="gray"
          className="h-full w-full max-w-[20rem] mx-auto p-3 shadow-md rounded-none"
        >
          <div className="flex items-center gap-4 p-4">
            <img
              src="/haketech_logo.png" // Update the path to the haketech logo here
              alt="brand"
              className="h-10 w-10"
            />
            <Typography className="text-base font-bold text-gray-300">
              Admin Console
            </Typography>
          </div>
          <List>
            <hr className="my-2 border-gray-800" />
            <Link to="/">
              <ListItem className={LIST_ITEM_STYLES}>
                <ListItemPrefix>
                  <RectangleGroupIcon className="h-5 w-5" />
                </ListItemPrefix>
                <Typography className="mr-auto font-normal text-inherit text-sm">
                  Dashboard
                </Typography>
              </ListItem>
            </Link>
            <Accordion open={open === 2}>
              <ListItem
                selected={open === 2}
                data-selected={open === 2}
                onClick={() => handleOpen(2)}
                className="px-3 py-[9px] hover:bg-opacity-20 text-gray-300 select-none focus:bg-opacity-20 active:bg-opacity-20 data-[selected=true]:bg-gray-50/20 hover:text-white focus:text-white active:text-white data-[selected=true]:text-white"
              >
                <ListItemPrefix>
                  <Square2StackIcon className="h-5 w-5" />
                </ListItemPrefix>
                <Typography className="mr-auto font-normal text-inherit text-sm">
                  User Management
                </Typography>
                <ChevronDownIcon
                  strokeWidth={3}
                  className={`ml-auto text-gray-300 h-4 w-4 transition-transform ${
                    open === 2 ? "rotate-180" : ""
                  }`}
                />
              </ListItem>
              <AccordionBody className="py-1">
                <List className="p-0">
                  <Link to="/roles_view">
                    <ListItem className={`px-12 ${LIST_ITEM_STYLES}`}>
                      <Typography className="mr-auto font-normal text-inherit text-sm">
                        Roles
                      </Typography>
                    </ListItem>
                  </Link>
                  <Link to="/assign_roles">
                    <ListItem className={`px-12 ${LIST_ITEM_STYLES}`}>
                      <Typography className="mr-auto font-normal text-inherit text-sm">
                        Roles Assign
                      </Typography>
                    </ListItem>
                  </Link>
                </List>
                <List className="p-0">
                  <Link to="/users_view">
                    <ListItem className={`px-12 ${LIST_ITEM_STYLES}`}>
                      <Typography className="mr-auto font-normal text-inherit text-sm">
                        Users
                      </Typography>
                    </ListItem>
                  </Link>
                  <Link to="/users_status">
                    <ListItem className={`px-12 ${LIST_ITEM_STYLES}`}>
                      <Typography className="mr-auto font-normal text-inherit text-sm">
                        Users Status
                      </Typography>
                    </ListItem>
                  </Link>
                  <Link to="/activity_log">
                    <ListItem className={`px-12 ${LIST_ITEM_STYLES}`}>
                      <Typography className="mr-auto font-normal text-inherit text-sm">
                        Activity Log
                      </Typography>
                    </ListItem>
                  </Link>
                </List>
              </AccordionBody>
            </Accordion>
            <Accordion open={open === 3}>
              <ListItem
                selected={open === 3}
                data-selected={open === 3}
                onClick={() => handleOpen(3)}
                className="px-3 py-[9px] hover:bg-opacity-20 text-gray-300 select-none focus:bg-opacity-20 active:bg-opacity-20 data-[selected=true]:bg-gray-50/20 hover:text-white focus:text-white active:text-white data-[selected=true]:text-white"
              >
                <ListItemPrefix>
                  <Square2StackIcon className="h-5 w-5" />
                </ListItemPrefix>
                <Typography className="mr-auto font-normal text-inherit text-sm">
                  GIS
                </Typography>
                <ChevronDownIcon
                  strokeWidth={3}
                  className={`ml-auto text-gray-300 h-4 w-4 transition-transform ${
                    open === 2 ? "rotate-180" : ""
                  }`}
                />
              </ListItem>
              <AccordionBody className="py-1">
                <List className="p-0">
                  <Link to="/map2d">
                    <ListItem className={`px-12 ${LIST_ITEM_STYLES}`}>
                      <Typography className="mr-auto font-normal text-inherit text-sm">
                        Map-2D
                      </Typography>
                    </ListItem>
                  </Link>
                  <Link to="/map3d">
                    <ListItem className={`px-12 ${LIST_ITEM_STYLES}`}>
                      <Typography className="mr-auto font-normal text-inherit text-sm">
                        Map-3D
                      </Typography>
                    </ListItem>
                  </Link>
                </List>
              </AccordionBody>
            </Accordion>
          </List>
        </Card>
      </aside>
    </>
  );
};

export default Sidebar;
