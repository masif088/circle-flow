import { RowsSelectionAndDeletions } from "@/constants";
import { CardHeader } from "reactstrap";

const RowSelectionAndDeletionHeader = () => {
  return (
    <CardHeader>
      <h2 className="mb-3">{RowsSelectionAndDeletions}</h2>
      <p>
        It can be useful to provide the user with the option to select rows in a DataTable. This can be done by using a
        click event to add / remove a class on the table rows. The{" "}
        <code className="api" title="DataTables API method">
          rows().data()
        </code>
        method can then be used to get the data for the selected rows. In this case it is simply counting the number of
        selected rows, but much more complex interactions can easily be developed.
      </p>
    </CardHeader>
  );
};

export default RowSelectionAndDeletionHeader;
