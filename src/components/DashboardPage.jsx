/* eslint-disable no-unused-vars */
import { useState } from "react";
import ApexCharts from "react-apexcharts";
import Chart from "react-apexcharts";
import {
  Card,
  CardHeader,
  Typography,
  CardBody,
} from "@material-tailwind/react";
import { UserGroupIcon, UserPlusIcon, UserMinusIcon, UsersIcon } from "@heroicons/react/24/solid";
const DashboardPage = () => {
  const [series, setSeries] = useState([14, 8, 6]); // Initial data
  const [labels, setLabels] = useState([
    "Total Users",
    "Active Users",
    "Deactive Users",
  ]);

  const options = {
    chart: {
      type: "donut",
    },
    labels: labels,
    plotOptions: {
      pie: {
        donut: {
          size: "50%",
        },
      },
    },
    dataLabels: {
      enabled: true,
    },
    colors: ["#008FFB", "#00E396", "#FF4560"],
  };

  const dailySalesChart = {
    type: "line",
    height: 220,
    series: [
      {
        name: "Sales",
        data: [50, 40, 300, 320, 500, 350, 200, 230, 500],
      },
    ],
    options: {
      colors: ["#0288d1"],
      stroke: {
        lineCap: "round",
      },
      markers: {
        size: 5,
      },
      xaxis: {
        categories: [
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
      },
    },
  };

  return (
    <>
      <div className="mt-12">
        <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4 mx-4">
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader
              variant="gradient"
              color="gray"
              floated={false}
              shadow={false}
              className="absolute grid h-12 w-12 place-items-center"
            >
              <UserGroupIcon className="w-6 h-6 text-white" />
            </CardHeader>
            <CardBody className="p-4 text-right">
              <Typography
                variant="small"
                className="font-normal text-blue-gray-900"
              >
                {"Total Roles"}
              </Typography>
              <Typography variant="h4" color="blue-gray">
                {"6"}
              </Typography>
            </CardBody>
          </Card>
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader
              variant="gradient"
              color="gray"
              floated={false}
              shadow={false}
              className="absolute grid h-12 w-12 place-items-center"
            >
              <UsersIcon className="w-6 h-6 text-white" />
            </CardHeader>
            <CardBody className="p-4 text-right">
              <Typography
                variant="small"
                className="font-normal text-blue-gray-900"
              >
                {"Total Users"}
              </Typography>
              <Typography variant="h4" color="blue-gray">
                {"14"}
              </Typography>
            </CardBody>
          </Card>
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader
              variant="gradient"
              color="gray"
              floated={false}
              shadow={false}
              className="absolute grid h-12 w-12 place-items-center"
            >
              <UserPlusIcon className="w-6 h-6 text-white" />
            </CardHeader>
            <CardBody className="p-4 text-right">
              <Typography
                variant="small"
                className="font-normal text-blue-gray-900"
              >
                {"Active Users"}
              </Typography>
              <Typography variant="h4" color="blue-gray">
                {"8"}
              </Typography>
            </CardBody>
          </Card>
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader
              variant="gradient"
              color="gray"
              floated={false}
              shadow={false}
              className="absolute grid h-12 w-12 place-items-center"
            >
              <UserMinusIcon className="w-6 h-6 text-white" />
            </CardHeader>
            <CardBody className="p-4 text-right">
              <Typography
                variant="small"
                className="font-normal text-blue-gray-900"
              >
                {"InActive Users"}
              </Typography>
              <Typography variant="h4" color="blue-gray">
                {"6"}
              </Typography>
            </CardBody>
          </Card>
        </div>
        <div className="mb-6 grid grid-cols-1 gap-y-12 gap-x-6 md:grid-cols-2 xl:grid-cols-2 mx-4">
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader
              variant="gradient"
              color="white"
              floated={false}
              shadow={false}
            >
              <Chart {...dailySalesChart} />
            </CardHeader>
            <CardBody className="px-6 pt-5">
              <Typography variant="h6" color="blue-gray">
                {"Users"}
              </Typography>
            </CardBody>
          </Card>
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader
              variant="gradient"
              color="white"
              floated={false}
              shadow={false}
            >
              <ApexCharts options={options} series={series} type="donut" />
            </CardHeader>
            {/* <CardBody className="px-6 pt-0">
              <Typography variant="h6" color="blue-gray">
                {"title"}
              </Typography>
              <Typography
                variant="small"
                className="font-normal text-blue-gray-600"
              >
                {"description"}
              </Typography>
            </CardBody> */}
          </Card>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
