import { Checkout, EmptyCart, Href, ImagePath, OrderTotal, ViewCard } from "@/constants";
import { CartHeaderItems } from "@/data/layout/Header";
import Image from "next/image";
import { useState } from "react";
import { X } from "react-feather";
import { Button, Input } from "reactstrap";

const CartHeaderList = () => {
  const [items, setItems] = useState(CartHeaderItems);

  const handleIncrement = (id: number) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
  };

  const handleDecrement = (id: number) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleDelete = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ul>
      {items.length > 0 ? (
        <>
          {items.map((item) => (
            <li key={item.id}>
              <div className="d-flex">
                <Image
                  className="img-fluid b-r-5 me-3 img-60"
                  src={`${ImagePath}/${item.image}`}
                  alt="cart-product"
                  width={60}
                  height={60}
                  unoptimized
                />
                <div className="flex-grow-1">
                  <span>{item.name}</span>
                  <div className="qty-box">
                    <div className="input-group">
                      <span className="input-group-prepend">
                        <Button className="quantity-left-minus" onClick={() => handleDecrement(item.id)}>
                          -
                        </Button>
                      </span>
                      <Input className="input-number" name="quantity" readOnly value={item.quantity} />
                      <span className="input-group-prepend">
                        <Button className="quantity-right-plus" onClick={() => handleIncrement(item.id)}>
                          +
                        </Button>
                      </span>
                    </div>
                  </div>
                  <h6 className="font-primary">${(item.price * item.quantity).toFixed(2)}</h6>
                </div>
                <div className="close-circle">
                  <a className="bg-danger" href={Href} onClick={() => handleDelete(item.id)}>
                    <i data-feather="x">
                      <X />
                    </i>
                  </a>
                </div>
              </div>
            </li>
          ))}
          <li className="total">
            <h6 className="mb-0">
              {OrderTotal}:{" "}
              <span className="f-right">${items.reduce((acc, i) => acc + i.price * i.quantity, 0).toFixed(2)}</span>
            </h6>
          </li>
          <li className="text-center">
            <Button color="primary" className="view-checkout w-100 f-w-700" href={Href}>
              {ViewCard}
            </Button>
            <Button color="primary" className="view-checkout w-100 f-w-700" href={Href}>
              {Checkout}
            </Button>
          </li>
        </>
      ) : (
        <div className={`cart-empty ${items.length === 0 ? "show" : ""}`}>
          <div className="cart-image justify-content-center d-flex">
            <Image
              height={100}
              width={100}
              className="img-fluid"
              src={`${ImagePath}/product/order-trash.gif`}
              alt="empty"
              unoptimized
            />
          </div>
          <h5 className="text-center">{EmptyCart}</h5>
        </div>
      )}
    </ul>
  );
};

export default CartHeaderList;
