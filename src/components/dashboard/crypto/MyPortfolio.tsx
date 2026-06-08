import { Href } from "@/constants";
import { CryptoItems, MyPortfolioOption } from "@/data/dashboard/Crypto";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Card, CardBody, CardHeader, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row, Table } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const MyPortfolio = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggle = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Col xxl="12" className="order-xxl-0 order-1">
      <Card className="portfolio-card">
        <CardHeader className="card-no-border mb-2">
          <div className="header-top">
            <h5 className="m-0">My Portfolio</h5>
            <div className="card-header-right-icon">
              <Dropdown direction="down" isOpen={dropdownOpen} toggle={toggle}>
                <DropdownToggle caret color="light-primary" className="btn dropdown-toggle">
                  BTC
                </DropdownToggle>
                <DropdownMenu end>
                  <DropdownItem href={Href}>ETH</DropdownItem>
                  <DropdownItem href={Href}>USD</DropdownItem>
                  <DropdownItem href={Href}>LTC</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <Row>
            <Col xxl="12" xl="7" sm="6" className="box-col-6">
              <div className="portfolio-chart-container">
                <div>
                  <ReactApexChart
                    options={MyPortfolioOption}
                    series={MyPortfolioOption.series}
                    type="radialBar"
                    height={280}
                  />
                </div>
              </div>
            </Col>
            <Col xxl="12" xl="5" sm="6" className="box-col-6">
              <div className="portfolio-table recent-table">
                <Table responsive>
                  <tbody>
                    {CryptoItems.map((coin) => (
                      <tr key={coin.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div className={`currency-icon ${coin.iconClass}`}>
                              <SvgIcon iconId={coin.icon} />
                            </div>
                            <div>
                              <h6 className="f-14 mb-1">{coin.name}</h6>
                              <div className="d-flex align-items-center gap-1">
                                <span className={`status ${coin.statusClass}`}></span>
                                <span className="f-light">{coin.shortName}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="text-end">
                          <h6 className="f-14 f-w-400 mb-1">{coin.balance}</h6>
                          <span className={coin.priceClass}>{coin.price}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MyPortfolio;
