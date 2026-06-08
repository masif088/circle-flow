import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Dropzone";
import { useState } from "react";
import { FilePond } from "react-filepond";
import { Col } from "reactstrap";

const DefaultDropzone = () => {
  const [files, setFiles] = useState([]);
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultDropzone}>
        <FilePond
          allowImagePreview={false}
          files={files}
          onupdatefiles={() => setFiles}
          allowMultiple={true}
          maxFiles={1}
          labelIdle={
            'Drag & Drop your files or <span class="filepond--label-action text-danger text-decoration-none">Browse</span>'
          }
        />
      </CommonCardWrapper>
    </Col>
  );
};
export default DefaultDropzone;
