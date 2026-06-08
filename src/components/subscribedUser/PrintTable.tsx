import { PrintTableProps } from "@/types/subscribedUser";
import { useEffect, useRef } from "react";
import { Button } from "reactstrap";
import Swal from "sweetalert2";

const PrintTable = <T,>({ data, columns, name = "Subscribed Users" }: PrintTableProps<T>) => {
  const printFrameRef = useRef<HTMLIFrameElement | null>(null);

  const cleanupPrintFrame = () => {
    if (printFrameRef.current) {
      document.body.removeChild(printFrameRef.current);
      printFrameRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cleanupPrintFrame();
    };
  }, []);

  const handlePrint = () => {
    try {
      cleanupPrintFrame();

      const printFrame = document.createElement("iframe");
      printFrameRef.current = printFrame;
      printFrame.style.position = "fixed";
      printFrame.style.right = "0";
      printFrame.style.bottom = "0";
      printFrame.style.width = "0";
      printFrame.style.height = "0";
      printFrame.style.border = "none";
      printFrame.title = "Print Preview";

      document.body.appendChild(printFrame);

      const printableColumns = columns.filter((col) => col.name);
      const sanitize = (str: string) => str.replace(/</g, "&lt;").replace(/>/g, "&gt;");

      const printContent = `<!DOCTYPE html>
        <html>
          <head>
            <title>${name}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 15px; }
              h1 { color: #333; font-size: 1.2rem; margin-bottom: 0.5rem; }
              .print-meta { font-size: 0.9rem; color: #666; margin-bottom: 1rem; }
              table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
              th { background-color: #f5f6f9; color: #737388; text-align: left; padding: 0.5rem; font-weight: bold; }
              td { padding: 0.5rem; border-bottom: 1px solid #ddd; }
              @page { size: auto; margin: 10mm; }
              @media print {
                body { padding: 0; margin: 0; }
                .no-print { display: none !important; }
              }
            </style>
          </head>
          <body>
            <h1>Newsletter ${name}</h1>
            <div class="print-meta">
              Generated on: ${new Date().toLocaleString()} | ${data.length} records
            </div>
            <table>
              <thead>
                <tr>
                  ${printableColumns.map((col) => `<th>${sanitize(String(col.name))}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${data
                  .map(
                    (item) => `
                  <tr>
                    ${printableColumns
                      .map((col) => {
                        const value = col.selector ? col.selector(item) : "";
                        return `<td>${value ? sanitize(String(value)) : ""}</td>`;
                      })
                      .join("")}
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
            <button class="no-print" onclick="window.print()" style="
              position: fixed; bottom: 20px; right: 20px;
              padding: 8px 16px; background: #4466f2; 
              color: white; border: none; border-radius: 4px;
              cursor: pointer; z-index: 1000;
            ">
              Print Now
            </button>
            <script>
              setTimeout(() => {
                window.print();
                window.addEventListener('afterprint', () => {
                  window.close();
                }, { once: true });
              }, 300);
            </script>
          </body>
        </html>`;

      const frameDoc = printFrame.contentDocument;
      if (frameDoc) {
        frameDoc.open();
        frameDoc.write(printContent);
        frameDoc.close();
      } else {
        throw new Error("Failed to initialize print frame");
      }
    } catch (err) {
      cleanupPrintFrame();
      Swal.fire({
        title: "Print Error",
        text: "Failed to generate print preview",
        icon: "error",
        timer: 2000,
        toast: true,
        position: "top-end",
      });
      console.error("Print error:", err);
    }
  };

  return (
    <Button color="primary" outline className="buttons-print" onClick={handlePrint}>
      <span>Print</span>
    </Button>
  );
};

export default PrintTable;
