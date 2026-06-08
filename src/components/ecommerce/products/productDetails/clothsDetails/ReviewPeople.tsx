import { Href, ImagePath } from "@/constants";
import { Reviews } from "@/data/ecommerce/Products";
import Image from "next/image";
import Link from "next/link";
import { Rating } from "react-simple-star-rating";
import { Col } from "reactstrap";

const ReviewPeople = () => {
  return (
    <Col xl="6">
      <div className="review-people">
        <ul className="review-list custom-scrollbar">
          {Reviews.map((review) => (
            <li key={review.id}>
              <div className="people-box">
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/${review.img}`}
                  alt={review.name}
                  width={60}
                  height={60}
                  unoptimized
                />
                <div className="people-comment">
                  <div className="people-name">
                    <div>
                      <Link className="name" href={Href}>
                        {review.name}
                      </Link>
                      <span className="c-o-light">({review.product})</span>
                    </div>
                    <div className="product-rating">
                      <div className="common-flex">
                        <Rating initialValue={review.rating} size={18} />
                      </div>
                    </div>
                    <h6 className="text-content">{review.date}</h6>
                  </div>
                  <div className="reply">
                    <p>{review.comment}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Col>
  );
};

export default ReviewPeople;
