import { ProductTableData } from "@/data/ecommerce/Products";
import { Table } from "reactstrap";

const AdditionalInfo = () => {
  return (
    <>
      <div className="info-part">
        <p className="c-o-light">
          The model is wearing a white blouse from our stylist&apos;s collection, see the image for a mock-up of what
          the actual blouse would look like.it has text written on it in a black cursive language which looks great on a
          white color.
        </p>
      </div>
      <div className="product-info-table custom-scrollbar">
        <Table responsive striped>
          <thead>
            <tr>
              <th scope="col">Material</th>
              <th scope="col">Colors</th>
              <th scope="col">Size Range</th>
              <th scope="col">Fit</th>
              <th scope="col">NeckLine</th>
              <th scope="col">Seam</th>
            </tr>
          </thead>
          <tbody>
            {ProductTableData.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th scope="row" key={cellIndex}>
                      {cell}
                    </th>
                  ) : (
                    <td key={cellIndex}>{cell}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </>
  );
};

export default AdditionalInfo;
