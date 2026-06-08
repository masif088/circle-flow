import { ImagePath } from "@/constants";
import { TiltCards } from "@/data/animations/TiltAnimation";
import Image from "next/image";
import { Fragment } from "react";
import Tilt from "react-parallax-tilt";
import { Card, CardBody, CardHeader } from "reactstrap";

const TiltCardsVariation = () => {
  return (
    <Fragment>
      {TiltCards.map((card) => (
        <div key={card.id} className={card.colClass}>
          <Card className={`${card.cardClass}`}>
            <CardHeader>
              <h5>{card.title}</h5>
            </CardHeader>
            <CardBody>
              <Tilt {...card.tiltProps} className="tilt-image">
                <Image className="img-fluid img-thumbnail" src={`${ImagePath}/${card.image}`} alt="Tilt" width={100} height={100} unoptimized />
              </Tilt>
              {card.content}
            </CardBody>
          </Card>
        </div>
      ))}
    </Fragment>
  );
};

export default TiltCardsVariation;
