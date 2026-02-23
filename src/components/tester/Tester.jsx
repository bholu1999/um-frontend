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

const TABLE_HEAD = ["Role Name", "Access", "Permissions", "Action"];

const Tester = () => {

  return (
    <Card className="h-full w-full mt-10">
      <CardHeader variant="gradient" color="gray" className="mb-4 p-6">
        <Typography variant="h6" color="white">
          Tester
        </Typography>
      </CardHeader>
      <CardHeader floated={false} shadow={false} className="rounded-none">
        <div className="flex items-center justify-between ">
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};
export default Tester;
