import { TransactionType } from "@/types/dashboard";
import { TrendingDown, TrendingUp } from "react-feather";
import { Table } from "reactstrap";

const CommonTable = ({ data }: { data: TransactionType[] }) => {
  return (
    <div className="table-responsive recent-table transaction-table custom-scrollbar">
      <Table>
        <thead>
          <tr>
            <th>Currency</th>
            <th>Value</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>
                <div className="d-flex">
                  {item.icon == "trending-down" ? (
                    <TrendingDown className="font-danger me-2" />
                  ) : (
                    <TrendingUp className="font-success me-2" />
                  )}
                  <div>
                    <h6 className="f-14 mb-0">
                      {item.type} {item.coin}
                    </h6>
                    <span className="f-light">{item.date}</span>
                  </div>
                </div>
              </td>
              <td>
                <span className="f-light f-w-500">{item.amount}</span>
              </td>
              <td>
                <span className="f-light f-w-500">{item.price}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default CommonTable;
