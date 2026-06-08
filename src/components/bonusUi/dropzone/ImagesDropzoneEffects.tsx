import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Dropzone";
import { useCallback, useState } from "react";
import Dropzone, { FileRejection } from "react-dropzone";
import { FaCheck, FaImage, FaTimes } from "react-icons/fa";
import { Button, Col } from "reactstrap";

const ImagesDropzoneEffects = () => {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");

  const onDrop = useCallback((acceptedFiles: File[], fileRejections: FileRejection[]) => {
    setIsDragActive(false);

    if (fileRejections.length > 0) {
      setUploadStatus("error");
      setTimeout(() => setUploadStatus("idle"), 2000);
      return;
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      if (file.type.match(/image.*/)) {
        setUploadedFiles([file]);
        setUploadStatus("success");
        setTimeout(() => setUploadStatus("idle"), 2000);
      } else {
        setUploadStatus("error");
        setTimeout(() => setUploadStatus("idle"), 2000);
      }
    }
  }, []);

  const onDragEnter = useCallback(() => {
    setIsDragActive(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setIsDragActive(false);
  }, []);

  return (
    <Col lg="4">
      <CommonCardWrapper heading={CardHeaderData.ImagesDropzoneEffects} bodyClass="animated-dropfile">
        <Dropzone
          onDrop={onDrop}
          onDragEnter={onDragEnter}
          onDragLeave={onDragLeave}
          accept={{
            "image/*": [".jpeg", ".jpg", ".png", ".bmp"],
          }}
          multiple={false}
        >
          {({ getRootProps, getInputProps }) => (
            <div {...getRootProps()} className={`dropzone ${isDragActive ? "drag-active" : ""}`}>
              <input {...getInputProps()} />
              <div>
                <div className={`imgupload ${uploadStatus !== "idle" ? "hidden" : ""}`}>
                  <FaImage className="icon" />
                </div>
                <div className={`imgupload ok ${uploadStatus === "success" ? "visible" : ""}`}>
                  <FaCheck className="icon" />
                </div>
                <div className={`imgupload stop ${uploadStatus === "error" ? "visible" : ""}`}>
                  <FaTimes className="icon" />
                </div>
                <p className="file-info">
                  {uploadedFiles.length > 0 ? uploadedFiles[0].name : "Only pics allowed! (jpg, jpeg, bmp, png)"}
                </p>
                <Button color="primary" className="upload-btn">
                  Search for your photo!
                </Button>
              </div>
            </div>
          )}
        </Dropzone>
      </CommonCardWrapper>
    </Col>
  );
};

export default ImagesDropzoneEffects;
