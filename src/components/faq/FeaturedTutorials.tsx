import { FeaturedTutorialsTitle, ImagePath } from "@/constants";
import { FeaturedTutorialsData } from "@/data/FAQ";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Rating } from "react-simple-star-rating";
import { Card, CardBody, CardFooter, Col, Row } from "reactstrap";

const FeaturedTutorials = () => {
  const [ratings, setRatings] = useState<number[]>([]);

  useEffect(() => {
    const randomRatings = FeaturedTutorialsData.map(() => parseFloat((Math.random() * 5).toFixed(1)));
    setRatings(randomRatings);
  }, []);
  return (
    <Col lg="12">
      <div className="header-faq">
        <h5 className="mb-0">{FeaturedTutorialsTitle}</h5>
      </div>
      <Row>
        {FeaturedTutorialsData.map((data, index) => (
          <Col xxl="3" md="6" className="box-col-6" key={data.id}>
            <Card className="features-faq product-box">
              <div className="faq-image product-img">
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/faq/${data.image}`}
                  alt="featured image"
                  width={100}
                  height={100}
                  unoptimized
                />
                <div className="product-hover">
                  <ul>
                    <li>
                      <i className="icon-link"></i>
                    </li>
                    <li>
                      <i className="icon-import"></i>
                    </li>
                  </ul>
                </div>
              </div>
              <CardBody>
                <h6 className="pb-1">{data.title}</h6>
                <p className="c-light">{data.description}</p>
              </CardBody>
              <CardFooter>
                <span>{data.date}</span>
                <span className="pull-right">
                  {ratings.length > 0 && (
                    <Rating fillColor="#FFB829" initialValue={ratings[index]} size={16} readonly />
                  )}
                </span>
              </CardFooter>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};
export default FeaturedTutorials;
