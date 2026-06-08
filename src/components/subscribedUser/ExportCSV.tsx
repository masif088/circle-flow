import { ExportCSVProps } from "@/types/subscribedUser";
import { Button } from "reactstrap";
import Swal from "sweetalert2";

const ExportCSV = <T,>({ data, columns, filename = "data" }: ExportCSVProps<T>) => {
  const handleExportCSV = () => {
    try {
      const printableColumns = columns.filter((col) => col.name);

      const headers = printableColumns.map((col) => `"${String(col.name).replace(/"/g, '""')}"`).join(",");

      const rows = data
        .map((item) =>
          printableColumns
            .map((col) => {
              if (col.selector) {
                const value = col.selector(item);
                return value ? `"${String(value).replace(/"/g, '""')}"` : '""';
              }
              return '""';
            })
            .join(",")
        )
        .join("\n");

      const csvContent = `${headers}\n${rows}`;

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      Swal.fire({
        title: "Exported!",
        text: `${data.length} rows exported to CSV`,
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: "Failed to export CSV",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
      console.error("Failed to export CSV: ", err);
    }
  };

  return (
    <Button color="primary" outline className="buttons-csv buttons-html5" onClick={handleExportCSV}>
      <span>CSV</span>
    </Button>
  );
};

export default ExportCSV;
