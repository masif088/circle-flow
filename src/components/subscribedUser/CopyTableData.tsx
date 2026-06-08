import { CopyTableDataProps } from "@/types/subscribedUser";
import { TableColumn } from "react-data-table-component";
import { Button } from "reactstrap";
import Swal from "sweetalert2";

const CopyTableData = <T,>({ data, columns }: CopyTableDataProps<T>) => {
  const getColumnName = (col: TableColumn<T>): string => {
    if (!col.name) return "";
    return String(col.name);
  };

  const handleCopyToClipboard = () => {
    try {
      const printableColumns = columns.filter((col) => col.name);
      const headers = printableColumns.map((col) => getColumnName(col)).join("\t");

      const rows = data
        .map((item) =>
          printableColumns
            .map((col) => {
              if (col.selector) {
                const value = col.selector(item);
                return value ? value.toString() : "";
              }
              return "";
            })
            .join("\t")
        )
        .join("\n");

      const clipboardData = `${headers}\n${rows}`;

      navigator.clipboard.writeText(clipboardData).then(() => {
        Swal.fire({
          title: "Copied!",
          text: `${data.length} rows copied to clipboard`,
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
          toast: true,
          position: "top-end",
        });
      });
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: "Failed to copy to clipboard",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <Button color="primary" outline className="buttons-copy buttons-html5" onClick={handleCopyToClipboard}>
      <span>Copy</span>
    </Button>
  );
};

export default CopyTableData;
