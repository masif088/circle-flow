import { ImagePath } from "@/constants";
import { userListData } from "@/data/Projects";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { Card, CardBody, Col, UncontrolledTooltip } from "reactstrap";
import CommonProjectHeader from "../common/CommonProjectHeader";

const TeamMembers = () => {
  return (
    <Col xl="4" md="6" className="order-xxl-0 order-sm-4 box-col-6 box-ord-4 xl-50">
      <Card>
        <CommonProjectHeader title="Team Members" subTitle="Total 205 Members" view="private_chat" />
        <CardBody className="invite-member pt-0">
          <ul>
            {userListData.map((data) => (
              <li key={data.id} className="common-align gap-2">
                <div className="flex-shrink-0">
                  <Image
                    className="img-fluid"
                    src={`${ImagePath}/${data.image}`}
                    alt="user"
                    width={40}
                    height={110}
                    unoptimized
                  />
                </div>
                <div className="flex-grow-1">
                  <h6>{data.name}</h6>
                  <span className="c-o-light">{data.email}</span>
                </div>
                <div className="d-flex">
                  <SvgIcon iconId="view-member" id={`tooltip-view-${data.id}`} />
                  <UncontrolledTooltip target={`tooltip-view-${data.id}`}>View</UncontrolledTooltip>
                  <SvgIcon iconId="stroke-note" id={`tooltip-chat-${data.id}`} />
                  <UncontrolledTooltip target={`tooltip-chat-${data.id}`}>Chat</UncontrolledTooltip>
                </div>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};
export default TeamMembers;
