import { ExportExcelProps } from "@/types/subscribedUser";
import { Button } from "reactstrap";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";

const ExportExcel = <T,>({ data, columns, filename = "data" }: ExportExcelProps<T>) => {
  const handleExportExcel = () => {
    try {
      const printableColumns = columns.filter((col) => col.name);

      const headers = printableColumns.map((col) => String(col.name));

      const rows = data.map((item) =>
        printableColumns.map((col) => {
          if (col.selector) {
            const value = col.selector(item);
            return value ? String(value) : "";
          }
          return "";
        })
      );

      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const blob = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `${filename}_${new Date().toISOString().slice(0, 10)}.xlsx`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      Swal.fire({
        title: "Exported!",
        text: `${data.length} rows exported to Excel`,
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: "Failed to export Excel",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
      console.error("Failed to export Excel: ", err);
    }
  };

  return (
    <Button color="primary" outline className="buttons-excel buttons-html5" onClick={handleExportExcel}>
      <span>Excel</span>
    </Button>
  );
};

export default ExportExcel;
