import { Href, ImagePath } from "@/constants";
import { CustomerReviewsData } from "@/data/ecommerce/Seller";
import Image from "next/image";
import { Rating } from "react-simple-star-rating";
import { AccordionBody, AccordionHeader, AccordionItem } from "reactstrap";

const ProductRatingReviews = () => {
  return (
    <AccordionItem>
      <AccordionHeader targetId="5">Product Rating &amp; Reviews</AccordionHeader>
      <AccordionBody accordionId="5" className="product-reviews">
        <div className="review-people">
          <ul className="review-list custom-scrollbar">
            {CustomerReviewsData.map((review) => (
              <li key={review.id} className="review-item">
                <div className="people-box">
                  <div className="user-image">
                    <Image
                      className="img-fluid"
                      src={`${ImagePath}/${review.userImg}`}
                      alt={review.userName}
                      width={60}
                      height={100}
                      unoptimized
                    />
                  </div>
                  <div className="people-comment">
                    <div className="people-name">
                      <a className="name" href={Href}>
                        {review.userName}
                      </a>
                      <div className="date-time">
                        <h6 className="text-content">{review.productName}</h6>
                        <Rating initialValue={review.rating} size={18} readonly />
                      </div>
                    </div>
                  </div>
                </div>
                <p>{review.comment}</p>
              </li>
            ))}
          </ul>
        </div>
      </AccordionBody>
    </AccordionItem>
  );
};

export default ProductRatingReviews;
