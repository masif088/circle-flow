import { SuggestedTracksColumns, SuggestedTracksList } from "@/data/SearchResult";
import { SuggestedTrackType } from "@/types/searchResult";
import dynamic from "next/dynamic";
import Link from "next/link";
import { IDataTableProps } from "react-data-table-component";
import { Col } from "reactstrap";
const DataTable = dynamic<IDataTableProps<SuggestedTrackType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const SuggestedTracks = () => {
  const DataCustomStyles = {
    headCells: {
      style: {
        backgroundColor: "#F5F6F9",
        color: "#737388",
        fontWeight: "bold",
        fontSize: "14px",
        paddingInline: "5px",
        paddingBlock: "10px",
      },
    },
    cells: {
      style: {
        fontSize: "14px",
        paddingInline: "5px",
        paddingBlock: "13px",
      },
    },
  };

  return (
    <Col sm="12">
      <div className="common-title common-space px-0">
        <h5>Your Suggested Tracks </h5>
        <Link href="subscribed_user"> View All</Link>
      </div>
      <div className="table-responsive recent-table custom-scrollbar">
        <DataTable
          data={SuggestedTracksList}
          columns={SuggestedTracksColumns}
          customStyles={DataCustomStyles}
          responsive={true}
          className="audio-table table-hover custom-scrollbar main-custom-table"
        />
      </div>
    </Col>
  );
};

export default SuggestedTracks;
