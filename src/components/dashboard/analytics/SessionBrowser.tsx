import { Href, ImagePath } from "@/constants";
import { BrowserList } from "@/data/dashboard/Analytics";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col, Table } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";

const SessionBrowser = () => {
  return (
    <Col xl="3" sm="6" className="ord-md-vi box-col-4">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Session by Browser</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 session-browser-table">
          <div className="recent-table custom-scrollbar">
            <Table responsive>
              <thead>
                <tr>
                  <th>Browser</th>
                  <th className="text-end">Sessions</th>
                </tr>
              </thead>
              <tbody>
                {BrowserList.map((browser) => (
                  <tr key={browser.name}>
                    <td>
                      <div className="common-flex align-items-center">
                        <Image
                          className="img-fluid rounded-circle"
                          src={`${ImagePath}/${browser.img}`}
                          alt={browser.name}
                          width={25}
                          height={25}
                          unoptimized
                        />
                        <a className="session-name" href={Href}>
                          {browser.name}
                        </a>
                      </div>
                    </td>
                    <td className="text-end">{browser.count.toLocaleString()}</td>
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

export default SessionBrowser;
