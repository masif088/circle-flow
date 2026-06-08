import { ExportPDFProps } from "@/types/subscribedUser";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Button } from "reactstrap";
import Swal from "sweetalert2";

const ExportPDF = <T,>({ data, columns, filename = "data" }: ExportPDFProps<T>) => {
  const handleExportPDF = () => {
    try {
      const doc = new jsPDF();
      const title = `Newsletter ${filename}`;
      const date = new Date().toLocaleDateString();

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

      doc.setFontSize(16);
      doc.text(title, 14, 15);
      doc.setFontSize(10);
      doc.text(`Generated on: ${date}`, 14, 22);

      autoTable(doc, {
        head: [headers],
        body: rows,
        startY: 25,
        styles: {
          cellPadding: 3,
          fontSize: 9,
          valign: "middle",
        },
        headStyles: {
          fillColor: [245, 246, 249],
          textColor: [115, 115, 136],
          fontStyle: "bold",
        },
      });

      doc.save(`${filename}_${new Date().toISOString().slice(0, 10)}.pdf`);

      Swal.fire({
        title: "Exported!",
        text: `${data.length} rows exported to PDF`,
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: "Failed to export PDF",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
      console.error("Failed to export PDF: ", err);
    }
  };

  return (
    <Button color="primary" outline className="buttons-pdf buttons-html5" onClick={handleExportPDF}>
      <span>PDF</span>
    </Button>
  );
};

export default ExportPDF;
