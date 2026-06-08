import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Dropzone";
import FilePondPluginImageExifOrientation from "filepond-plugin-image-exif-orientation";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import { useState } from "react";
import { FilePond, registerPlugin } from "react-filepond";
import { Col } from "reactstrap";

registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview);

const ImagePreview = () => {
  const [files, setFiles] = useState([]);
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.ImagePreview}>
        <FilePond
          allowImagePreview={true}
          files={files}
          allowReorder={true}
          allowMultiple={true}
          maxFiles={1}
          onupdatefiles={() => setFiles}
          labelIdle='Drag & Drop your files or <span class="filepond--label-action text-danger text-decoration-none">Browse</span>'
        />
      </CommonCardWrapper>
    </Col>
  );
};
export default ImagePreview;
