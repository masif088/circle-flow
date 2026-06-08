import { ImagePath } from "@/constants";
import { UsersList } from "@/data/dashboard/ECommerce";
import Image from "next/image";
import Link from "next/link";
import { Card, CardBody, CardHeader, Col, Table } from "reactstrap";

const TopCustomer = () => {
  return (
    <Col xxl="3" md="5" sm="6" className="box-col-5">
      <div className="appointment">
        <Card>
          <CardHeader className="card-no-border">
            <div className="header-top">
              <h5 className="m-0">Top Customer</h5>
            </div>
          </CardHeader>
          <CardBody className="pt-0">
            <div className="appointment-table customer-table custom-scrollbar">
              <Table borderless responsive>
                <tbody>
                  {UsersList.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <Image
                          className="img-fluid img-40 rounded-circle me-2"
                          src={`${ImagePath}/${user.image}`}
                          alt={user.name}
                          width={40}
                          height={40}
                          unoptimized
                        />
                      </td>
                      <td className="img-content-box">
                        <Link className="f-w-500" href="user_profile">
                          {user.name}
                        </Link>
                        <span className="f-light">{user.email}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </CardBody>
        </Card>
      </div>
    </Col>
  );
};

export default TopCustomer;
