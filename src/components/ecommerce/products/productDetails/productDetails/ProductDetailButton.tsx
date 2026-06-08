import { useRouter } from "next/navigation";
import { Button } from "reactstrap";

export const ProductDetailButton = () => {
  const router = useRouter();

  return (
    <div className="m-t-15 common-flex">
      <Button className="btn-hover-effect" color="primary" onClick={() => router.push(`/ecommerce/cart`)}>
        <i className="fa fa-shopping-basket me-1"></i>
        {"Add To Cart"}
      </Button>
      <Button className="btn-hover-effect" color="danger" onClick={() => router.push(`/ecommerce/wishlist`)}>
        <i className="fa fa-heart me-1"></i>
        {"Add To WishList"}
      </Button>
    </div>
  );
};
