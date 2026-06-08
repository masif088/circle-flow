import { ImagePath } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import { ProductItemInterface, ProductModalInterfaceType } from "@/types/products";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Col, Modal, ModalHeader, Row } from "reactstrap";
import { ModalButtons } from "./ModalButtons";
import { ModalProductDetails } from "./ModalProductDetails";
import { ModalQuantity } from "./ModalQuantity";

const ProductModal: React.FC<ProductModalInterfaceType> = ({ value, setOpenModal, dataId, quantity, setQuantity }) => {
  const [open, setOpen] = useState(value);
  const { productItem } = useAppSelector((state) => state.product);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [singleProduct, setSingleProduct] = useState<ProductItemInterface | undefined | [] | any>([]);

  useEffect(() => {
    productItem.forEach((product: ProductItemInterface) => {
      if (product.id === dataId) setSingleProduct(product);
    });
  }, [productItem, dataId]);

  const onCloseModal = () => {
    setOpen(false);
    setOpenModal(false);
  };

  return (
    <Modal centered size="lg" wrapClassName="product-box" isOpen={open} toggle={onCloseModal}>
      <ModalHeader color="transparent" toggle={onCloseModal}>
        <Row className="product-box">
          <Col lg="6" className="product-img justify-content-center align-content-center">
            <Image
              width={788}
              height={859}
              className="img-fluid"
              src={`${ImagePath}/ecommerce/${singleProduct?.image}`}
              alt="image"
              unoptimized
            />
          </Col>
          <Col lg="6" className="text-start">
            <div className="product-details">
              <ModalProductDetails singleProduct={singleProduct} />
              <div className="product-qnty">
                <ModalQuantity quantity={quantity} setQuantity={setQuantity} />
                <ModalButtons singleProduct={singleProduct} quantity={quantity} />
              </div>
            </div>
          </Col>
        </Row>
      </ModalHeader>
    </Modal>
  );
};
export default ProductModal;
