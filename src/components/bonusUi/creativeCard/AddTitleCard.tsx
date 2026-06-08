import { Href } from "@/constants";
import Link from "next/link";
import { PlusSquare } from "react-feather";
import { Card, CardBody, Col } from "reactstrap";

const AddTitleCard = () => {
  return (
    <Col xxl="3" sm="12" xl="6" className="box-col-4">
      <Card className="common-hover">
        <CardBody>
          <Link className="effect-card" href={Href}>
            <div className="common-box1 common-align">
              <PlusSquare />
              <h5>Add the title of the card</h5>
            </div>
            <p className="mb-0">
              This is an example card for you to use. you are able to include subtitles in your according.
            </p>
            <div className="go-corner">
              <div className="go-arrow" />
            </div>
          </Link>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AddTitleCard;
