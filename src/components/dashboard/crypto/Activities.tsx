import { ImagePath } from "@/constants";
import { ActivitiesList } from "@/data/dashboard/Crypto";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col, Table } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";

const Activities = () => {
  return (
    <Col xxl="12" sm="6" className="box-col-6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">Activities</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 activity-card">
          <div className="appointment-table customer-table table-responsive">
            <Table responsive borderless className="custom-scrollbar">
              <tbody>
                {ActivitiesList.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <Image
                        className="img-fluid img-40 rounded-circle me-2"
                        src={`${ImagePath}/${item.img}`}
                        alt={item.name}
                        width={100}
                        height={100}
                        unoptimized
                      />
                    </td>
                    <td className="img-content-box">
                      <a className="d-block f-w-500" href="/user-profile">
                        {item.name}
                      </a>
                      <span className="f-light">To : {item.to}</span>
                    </td>
                    <td className="text-end">
                      <span className={`font-${item.type}`}>{item.amount}</span>
                      <span className="d-block f-light">{item.date}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Activities;
