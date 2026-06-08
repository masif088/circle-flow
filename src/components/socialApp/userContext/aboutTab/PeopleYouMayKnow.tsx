import { AddFriend, ImagePath } from "@/constants";
import { PeopleKnowList } from "@/data/SocialApp";
import { PeopleYouMayKnowProp } from "@/types/socialApp";
import Image from "next/image";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";

const PeopleYouMayKnow: React.FC<PeopleYouMayKnowProp> = ({ heading }) => {
  return (
    <Col sm="12">
      <Card>
        <CardHeader>
          <h5>{heading}</h5>
        </CardHeader>
        <CardBody className="avatar-showcase">
          <div className="pepole-knows">
            <ul className="flex-wrap simple-list flex-row">
              {PeopleKnowList.map((data, index) => (
                <li key={index}>
                  <div className="add-friend text-center">
                    <Image
                      className="img-60 img-fluid rounded-circle"
                      alt="user"
                      src={`${ImagePath}/${data.peopleImageName}`}
                      width={100}
                      height={100}
                      unoptimized
                    />
                    <span className="d-block">{data.peopleName}</span>
                    <Button color="primary" size="xs">
                      {AddFriend}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default PeopleYouMayKnow;
