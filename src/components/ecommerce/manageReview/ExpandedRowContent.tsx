import { RatingPart, ReviewTableStatus, ProductListTableName, ReviewerTableName } from "@/data/ecommerce/ManageReview";
import { CustomExpandableComponentProp } from "@/types/ecommerceType";
import { Table } from "reactstrap";

const ExpandedRowContent: React.FC<CustomExpandableComponentProp> = ({ data }) => {
  return (
    <Table cellPadding={5} cellSpacing={0} border={0}>
      <tbody>
        <tr>
          <td>Add Products</td>
          <td>
            <ProductListTableName images={data.productImage} name={data.productName} />
          </td>
        </tr>
        <tr>
          <td>Reviewer:</td>
          <td>
            <ReviewerTableName images={data.userImage} name={data.userName} email={data.userEmail} />
          </td>
        </tr>
        <tr>
          <td>Review:</td>
          <td>
            <RatingPart rating={data.rating} review={data.review} />
          </td>
        </tr>
        <tr>
          <td>Date:</td>
          <td>{data.date}</td>
        </tr>
        <tr>
          <td>Status:</td>
          <td>
            <ReviewTableStatus name={data.status} />
          </td>
        </tr>
      </tbody>
    </Table>
  );
};

export default ExpandedRowContent;
