import { Href } from "@/constants";
import { ProgressBar, ProgressList } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const OrderStatus = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dynamicProgressList, setDynamicProgressList] = useState(ProgressList);

  const toggleDropdown = () => setDropdownOpen((prevState) => !prevState);

  useEffect(() => {
    const interval = setInterval(() => {
      setDynamicProgressList((prevList) =>
        prevList.map((item) => {
          const newValue = Math.floor(Math.random() * 100) + 1;
          return {
            ...item,
            seriesValue: newValue,
            subtitle: `${newValue}%`,
          };
        })
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <Col xl="6" lg="12" className="box-col-6">
      <Card>
        <CardHeader>
          <div className="header-top">
            <h5>Order Status</h5>
            <div className="card-header-right-icon">
              <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                <DropdownToggle caret className="btn" color="light-primary">
                  Today
                </DropdownToggle>
                <DropdownMenu end>
                  <DropdownItem href={Href}>Today</DropdownItem>
                  <DropdownItem href={Href}>Tomorrow</DropdownItem>
                  <DropdownItem href={Href}>Yesterday</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <div className="chart-container progress-chart">
            {dynamicProgressList.map((item, idx) => {
              const options = ProgressBar({
                seriesValue: item.seriesValue,
                title: item.title,
                subtitle: item.subtitle,
                color: item.color,
              });
              return (
                <Chart key={`${item.title}-${idx}`} options={options} series={options.series} type="bar" height={70} />
              );
            })}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OrderStatus;
