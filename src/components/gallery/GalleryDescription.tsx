import { descriptionGallery, Href, ImageGalleryDescriptionTitle, ImagePath, PortfolioTitle } from "@/constants";
import { GalleryGridImages } from "@/data/Gallery";
import Image from "next/image";
import Link from "next/link";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const GalleryDescription = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={ImageGalleryDescriptionTitle} />
        <CardBody className="my-gallery gallery-with-description mb-0">
          <Row>
            <Gallery withCaption>
              {GalleryGridImages.map((item, index) => (
                <Col xl="3" sm="6" md="4" key={index}>
                  <figure key={index} className="m-0" itemProp="caption description">
                    <Item
                      original={`${ImagePath}/big-lightgallry/${item}`}
                      thumbnail={`${ImagePath}/big-lightgallry/${item}`}
                      width="802"
                      height="476"
                      caption={`${PortfolioTitle}\n${descriptionGallery}`}
                    >
                      {({ ref, open }) => (
                        <Link href={Href} onClick={open}>
                          <Image
                            className="img-thumbnail border-bottom-0 p-2 rounded-0 rounded-top-1 gallery-img-size"
                            ref={ref}
                            src={`${ImagePath}/lightgallry/${item}`}
                            alt="thumbnail"
                            width={100}
                            height={100}
                            unoptimized
                          />
                          <div className="caption border-top-0 p-2">
                            <h4 className="mt-0">{PortfolioTitle}</h4>
                            <p>{descriptionGallery}</p>
                          </div>
                        </Link>
                      )}
                    </Item>
                  </figure>
                </Col>
              ))}
            </Gallery>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default GalleryDescription;
