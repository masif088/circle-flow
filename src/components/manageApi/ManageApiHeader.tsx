import { ManageApiHeaderType } from "@/types/manageApi";
import Link from "next/link";

const ManageApiHeader = ({ ButtonName }: ManageApiHeaderType) => {
  return (
    <div>
      <Link className="btn btn-primary" href={`applications/ecommerce/add-products`}>
        <i className="fa fa-plus" />
        {ButtonName}
      </Link>
    </div>
  );
};
export default ManageApiHeader;
