import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Table,
  Row,
  Col,
  Badge,
} from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
import Image from "next/image";
import { IncomeOptions, SalesList } from "@/data/dashboard/Nft";
import { Href, ImagePath } from "@/constants";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Income = () => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  const toggleDropdown = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Col xl="6" className="box-col-12">
      <Card className="income-wrap">
        <Row className="mx-0">
          <Col xxl="6" className="px-0" xl="12" md="6">
            <CardHeader className="card-no-border">
              <div className="header-top">
                <h5 className="m-0">Income</h5>
                <div className="card-header-right-icon">
                  <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                    <DropdownToggle color="light-primary" caret className="btn">
                      Weekly
                    </DropdownToggle>
                    <DropdownMenu end>
                      <DropdownItem href={Href}>Weekly</DropdownItem>
                      <DropdownItem href={Href}>Monthly</DropdownItem>
                      <DropdownItem href={Href}>Yearly</DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </CardHeader>
            <CardBody className="pt-0">
              <div className="income-chart-wrapper">
                <div>
                  <Chart options={IncomeOptions} series={IncomeOptions.series} type="area" height={250} />
                </div>
              </div>
            </CardBody>
          </Col>
          <Col md="6" className="px-0 d-xxl-block d-xl-none">
            <CardHeader className="card-no-border ps-md-0">
              <div className="header-top">
                <h5>Artworks</h5>
                <CommonDropdown />
              </div>
            </CardHeader>
            <CardBody className="pt-0 sale-status-table ps-md-0">
                <Table responsive>
                  <thead>
                    <tr>
                      <th className="f-light f-w-500 pt-0">Course</th>
                      <th className="f-light f-w-500 pt-0">Sale</th>
                      <th className="f-light f-w-500 text-end pt-0">Earnings</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SalesList.map((sale) => (
                      <tr key={sale.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <Image src={`${ImagePath}/${sale.img}`} alt={sale.alt} width={35} height={35} unoptimized />
                            <div>
                              <a className="f-14" href="seller_details">
                                {sale.title}
                              </a>
                              <span className="f-light f-12">{sale.seller}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <h6 className="f-14">{sale.quantity}</h6>
                        </td>
                        <td className="text-end">
                          <Badge color="light-success" className="badge-light-success txt-success f-w-500">
                            {sale.price}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
            </CardBody>
          </Col>
        </Row>
      </Card>
    </Col>
  );
};

export default Income;
