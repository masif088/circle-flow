export const ProductTable = () => {
  return (
    <>
      <div>
        <table className="product-page-width">
          <tbody>
            <tr>
              <td>
                <b>Brand &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b>
              </td>
              <td>Pixelstrap</td>
            </tr>
            <tr>
              <td>
                <b>Availability &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b>
              </td>
              <td className="txt-success f-w-700">In Stock</td>
            </tr>
            <tr>
              <td>
                <b>Seller &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b>
              </td>
              <td>Hector Magana</td>
            </tr>
            <tr>
              <td>
                <b>Material &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b>
              </td>
              <td>Cotton</td>
            </tr>
            <tr>
              <td>
                <b>Fit &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b>
              </td>
              <td>Regular Fit</td>
            </tr>
          </tbody>
        </table>
      </div>
      <hr />
    </>
  );
};
