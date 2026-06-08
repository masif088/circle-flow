import { Href, ImagePath } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { decrementData, incrementData, removeAllCartData } from "@/redux/reducers/CartSlice";
import { toggleWishList } from "@/redux/reducers/WishList";
import { AppDispatch } from "@/redux/store";
import { PriceDetailsType, ShoppingCartItemNameType } from "@/types/ecommerceType";
import { CartType } from "@/types/products";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import Link from "next/link";
import { TableColumn } from "react-data-table-component";
import { Badge, Button, Input, UncontrolledTooltip } from "reactstrap";

const ShoppingCartItemName: React.FC<ShoppingCartItemNameType> = ({ images, name, colors, subProductTitle }) => {
  return (
    <div className="shopping-product-names ">
      <div className="light-product-box ">
        <Image
          className="img-fluid common-size-img"
          src={`${ImagePath}/ecommerce/${images}`}
          alt={images}
          width={65}
          height={100}
          unoptimized
        />
      </div>
      <ul>
        <li>
          <h6>{name}</h6>
        </li>
        <li>
          <p className="m-0">{subProductTitle}</p>
          <span className="common-dot"></span>
          <span>
            Colour:
            {colors.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </span>
        </li>
      </ul>
    </div>
  );
};

const Quantity = ({ item }: { item: CartType }) => {
  const dispatch = useAppDispatch();
  const incrementQty = (product: CartType, quantity: number) =>
    dispatch(incrementData({ item: product, quantity: quantity }));
  const decrementQuantity = (id: number) => dispatch(decrementData(id));

  return (
    <>
      <div className="touchspin-wrapper">
        <Button
          color="primary"
          className="decrement-touchspin btn-touchspin touchspin-primary p-2"
          onClick={() => decrementQuantity(item.id)}
        >
          <i className="fa fa-minus"> </i>
        </Button>
        <Input className="input-touchspin spin-outline-primary" type="number" value={item.total} readOnly />
        <Button
          color="primary"
          className="increment-touchspin btn-touchspin touchspin-primary p-2"
          onClick={() => incrementQty(item, 1)}
        >
          <i className="fa fa-plus"></i>
        </Button>
      </div>
    </>
  );
};

const PriceDetails: React.FC<PriceDetailsType> = ({ price, discountPrice }) => {
  return (
    <div className="cart-price">
      <h5>&#36;{price}</h5>
      <del className="c-o-light">&#36;{discountPrice}</del>
    </div>
  );
};

const ShoppingCartItemAction: React.FC<{ onDelete: () => void; item: CartType }> = ({ onDelete, item }) => {
  const dispatch = useAppDispatch();
  const { wishlist } = useAppSelector((state) => state.wishlist);
  const isInWishlist = wishlist.some((data) => data.id === item.id);
  return (
    <div className="shopping-product-action">
      <Link
        className={`square-white ${isInWishlist ? "bg-light-danger" : ""}`}
        href={Href}
        id={`wishlist-${item.id}`}
        onClick={() => dispatch(toggleWishList(item))}
      >
        <SvgIcon iconId="fill-wishlist" />
      </Link>
      <UncontrolledTooltip target={`wishlist-${item.id}`}>Wishlist</UncontrolledTooltip>
      <Link className="square-white" href={Href} id={`delete-${item.id}`}>
        <SvgIcon iconId="trash1" onClick={onDelete} style={{ cursor: "pointer" }} />
      </Link>
      <UncontrolledTooltip target={`delete-${item.id}`}>Delete</UncontrolledTooltip>
    </div>
  );
};

export const ShoppingCartItemColumns = (
  handleDelete: (row: CartType) => void,
  dispatch: AppDispatch,
  cart: CartType[]
): TableColumn<CartType>[] => [
  {
    name: (
      <div className="d-flex justify-content-center align-content-center">
        <span className="c-o-light f-w-600">Shopping Cart</span>
        <Badge color="secondary" className="ms-2 rounded-circle">
          {cart.length}
        </Badge>
      </div>
    ),
    cell: (row) => (
      <ShoppingCartItemName images={row.image} name={row.name} colors={row.colors} subProductTitle={row.note} />
    ),
    grow: 4,
  },
  {
    name: "",
    cell: (row) => <PriceDetails price={row.price} discountPrice={row.discountPrice} />,
  },
  {
    name: "",
    cell: (row) => <Quantity item={row} />,
    grow: 2,
  },
  {
    name: "",
    cell: (row) => <h4 className="txt-primary">&#36;{row.price * (row.total || 1)}</h4>,
  },
  {
    name: (
      <div className="d-flex justify-content-center align-content-center" onClick={() => dispatch(removeAllCartData())}>
        <span className="c-o-light f-w-600 me-2">Clear All</span>
        <SvgIcon iconId="trash1" />
      </div>
    ),
    cell: (row: CartType) => <ShoppingCartItemAction onDelete={() => handleDelete(row)} item={row} />,
  },
];
