import { Href, ImagePath } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCartData } from "@/redux/reducers/CartSlice";
import { removeFromWishList } from "@/redux/reducers/WishList";
import { CartType } from "@/types/products";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, CardBody, Col, Row } from "reactstrap";

const Wishlist = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { wishlist } = useAppSelector((state) => state.wishlist);

  const moveToCart = (item: CartType) => {
    router.push(`cart`);
    dispatch(addToCartData({ item, quantity: 1 }));
  };
  return (
    <Row>
      <Col sm="12">
        <Card>
          <CardBody>
            <h5>
              Wishlist <span className="c-o-light">{`(${wishlist.length})`}</span>
            </h5>
          </CardBody>
        </Card>
      </Col>
      <Col xs="12">
        <Row className="g-3 m-b-20">
          {wishlist.map((item) => (
            <Col xxl="4" sm="6" key={item.id} className="box-col-6 inbox-data">
              <Card className="mb-0 h-100">
                <CardBody className="wishlist-box ">
                  <div>
                    <div className="wishlist-image">
                      <Link href={Href} onClick={() => router.push(`products/product_grid`)}>
                        <Image
                          src={`${ImagePath}/ecommerce/${item.image}`}
                          alt={item.name}
                          width={100}
                          height={100}
                          unoptimized
                        />
                      </Link>
                      <div className="wishlist-close-btn">
                        <Button color="light" className="trash-3" onClick={() => dispatch(removeFromWishList(item.id))}>
                          <i className="fa fa-xmark"></i>
                        </Button>
                      </div>
                    </div>
                    <div className="wishlist-footer">
                      <span className="brand-name">{item.name}</span>
                      <Link href="products/product_grid">
                        <h6>{item.note}</h6>
                      </Link>
                      <span className={`txt-${item.stock === "In stock" ? "success" : "danger"} mt-1`}>
                        {item.stock}
                      </span>{" "}
                      :
                      <h6 className="price">
                        ${item.price.toFixed(2)} <del>${parseInt(item.discountPrice).toFixed(2)}</del>
                      </h6>
                      <Button
                        color="primary"
                        className={`btn-hover-effect ${item.stock === "Out of stock" ? "disabled" : ""} mb-2`}
                        onClick={() => moveToCart(item)}
                      >
                        <i className="fa fa-cart-shopping me-2"></i>
                        Move to Cart
                      </Button>
                      {item.stock === "Out of stock" && (
                        <div className="common-flex">
                          <Button color="danger" className="btn-hover-effect" href={Href}>
                            <i className="fa fa-bell me-2"></i>
                            Notify Me When Available
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
};

export default Wishlist;
