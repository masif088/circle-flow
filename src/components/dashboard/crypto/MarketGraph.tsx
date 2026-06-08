import { Href } from "@/constants";
import { Balances, MarketOptions } from "@/data/dashboard/Crypto";
import dynamic from "next/dynamic";
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Row,
  UncontrolledDropdown,
} from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const MarketGraph = () => {
  return (
    <Col xl="12">
      <Card className="market-card">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Market Graph</h5>
            <div className="card-header-right-icon">
              <UncontrolledDropdown className="icon-dropdown">
                <DropdownToggle color="transparent" caret={false} className="btn p-0">
                  <i className="icon-more-alt"></i>
                </DropdownToggle>
                <DropdownMenu end>
                  <DropdownItem href={Href}>1H</DropdownItem>
                  <DropdownItem href={Href}>1D</DropdownItem>
                  <DropdownItem href={Href}>1W</DropdownItem>
                  <DropdownItem href={Href}>1M</DropdownItem>
                  <DropdownItem href={Href}>1Y</DropdownItem>
                </DropdownMenu>
              </UncontrolledDropdown>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <Row className="m-0 overall-card">
            <Col xxl="8" xl="7" md="8" sm="7" className="p-0 box-col-7 col-ed-7">
              <div className="market-chart-container">
                <div id="market-chart">
                  <ReactApexChart options={MarketOptions} series={MarketOptions.series} type="line" height={300} />
                </div>
              </div>
            </Col>
            <Col xxl="4" xl="5" md="4" sm="5" className="p-0 box-col-5 col-ed-5">
              <Row className="g-sm-3 g-2">
                {Balances.map((item) => (
                  <Col md="12" key={item.id}>
                    <div className="light-card balance-card align-items-center d-flex justify-content-between">
                      <h6 className="f-w-400 f-14 mb-0">{item.title}</h6>
                      <div className="ms-auto text-end">
                        <Badge color={item.badgeClass} className={`rounded-pill ${item.badgeClass}`}>
                          {item.change}
                        </Badge>
                      </div>
                    </div>
                  </Col>
                ))}
                <Col md="12">
                  <Button color="outline-dark" className="w-100" type="button">
                    See All Balance
                  </Button>
                </Col>
              </Row>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MarketGraph;
