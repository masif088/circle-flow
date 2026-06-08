import { descriptionGallery, GalleryPlaceholderTitle, Href, ImagePath, PortfolioTitle } from "@/constants";
import { GalleryGridImages } from "@/data/Gallery";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const GalleryPlaceholder = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={GalleryPlaceholderTitle} />
        {loading ? (
          <div className="gallery-description-skeleton loader_skeleton">
            <Row className="gy-4">
              {dynamicNumber(12).map((_, index) => (
                <Col xxl="3" lg="4" sm="6" key={index} className="box-col-4">
                  <div className="skeleton-wrapper">
                    <div className="skeleton-image"> </div>
                    <div className="skeleton-caption">
                      <div className="skeleton-name"></div>
                      <div className="skeleton-desc"></div>
                      <div className="skeleton-desc"></div>
                      <div className="skeleton-desc"></div>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        ) : (
          <CardBody className="my-gallery gallery-with-description">
            <Row>
              <Gallery withCaption>
                {GalleryGridImages.map((item, index) => (
                  <Col sm="6" lg="4" key={index}>
                    <figure key={index} className="box-col-4 m-0" itemProp="associatedMedia">
                      <Item
                        original={`${ImagePath}/big-lightgallry/${item}`}
                        thumbnail={`${ImagePath}/big-lightgallry/${item}`}
                        width="802"
                        height="476"
                        caption={`${PortfolioTitle}\n${descriptionGallery}`}
                      >
                        {({ ref, open }) => (
                          <Link href={Href} onClick={open}>
                            <div className="border-bottom-0 p-2 rounded-0 rounded-top-1 mb-0">
                              <Image
                                className="gallery-img-size"
                                ref={ref}
                                src={`${ImagePath}/lightgallry/${item}`}
                                alt="thumbnail"
                                width={100}
                                height={100}
                                unoptimized
                              />
                            </div>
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
        )}
      </Card>
    </Col>
  );
};

export default GalleryPlaceholder;
