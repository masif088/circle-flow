import { Href, ImagePath } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { decrementQuantity, incrementQuantity, removeFromCart } from "@/redux/reducers/ProductDashSlice";
import Image from "next/image";
import React from "react";
import { Search } from "react-feather";
import { InputGroup, InputGroupText, Input, Button } from "reactstrap";

const Billings = () => {
  const dispatch = useAppDispatch();
  const { cart } = useAppSelector((state) => state.productDashboard);

  return (
    <>
      <h5 className="m-0">Billings</h5>
      <InputGroup className="common-search p-b-15">
        <InputGroupText>
          <Search className="search-icon text-gray" />
        </InputGroupText>
        <Input type="text" placeholder="Search Product..." />
      </InputGroup>
      <div className="order-quantity p-b-20 border-bottom">
        <div className="custom-scrollbar">
          {cart.length != 0 ? (
            cart.map((item) => (
              <div key={item.id} className="order-details-wrapper">
                <div className="left-details">
                  <div className="order-img widget-hover">
                    <Image src={`${ImagePath}/${item.image}`} alt={item.title} width={100} height={100} unoptimized />
                  </div>
                </div>
                <div className="category-details">
                  <div className="order-details-right">
                    <span className="text-gray mb-1">
                      Category : <span className="font-dark">{item.category}</span>
                    </span>
                    <h6 className="f-14 f-w-500 mb-3">{item.title}</h6>
                    <div className="last-order-detail">
                      <h6 className="txt-primary">${item.price.toFixed(2)}</h6>
                      <a href={Href} onClick={() => dispatch(removeFromCart(item.id))}>
                        <i className="fa fa-trash trash-remove"></i>
                      </a>
                    </div>
                  </div>
                  <div className="right-details">
                    <div className="touchspin-wrapper">
                      <button
                        className="decrement-touchspin btn-touchspin"
                        onClick={() => dispatch(decrementQuantity(item.id))}
                      >
                        <i className="fa fa-minus text-gray"></i>
                      </button>
                      <input className="input-touchspin" type="number" value={item.quantity} readOnly />
                      <button
                        className="increment-touchspin btn-touchspin"
                        onClick={() => dispatch(incrementQuantity(item.id))}
                      >
                        <i className="fa fa-plus text-gray"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="card-body p-0 trash-items">
              <div className="empty-cart-wrapper">
                <div className="empty-cart-content">
                  <Image
                    src={`${ImagePath}/dashboard-8/order-trash.gif`}
                    alt="order-trash"
                    width={100}
                    height={100}
                    unoptimized
                  />
                </div>
                <h6 className="text-gray">Your cart is empty!!!</h6>
                <a href="category"></a>
              </div>
            </div>
          )}
        </div>
        <div className="coupon-code">
          <InputGroup>
            <Input type="text" placeholder="Enter Coupon Code..." />
            <Button color="light-secondary" className="btn bg-light-secondary">
              Apply
            </Button>
          </InputGroup>
        </div>
      </div>
    </>
  );
};

export default Billings;
