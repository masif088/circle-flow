import Image from "next/image";
import { FC, Fragment, useState } from "react";
import Dropzone from "react-dropzone";
import { Button } from "reactstrap";

const CommonFileUpload: FC<{ multiple?: boolean }> = ({ multiple = false }) => {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const onDrop = (acceptedFiles: File[]) => {
    setUploadedFiles((prevFiles) => (multiple ? [...prevFiles, ...acceptedFiles] : [...prevFiles, acceptedFiles[0]]));
  };

  const removeFile = (indexToRemove: number) =>
    setUploadedFiles((prevFiles) => prevFiles.filter((_, index) => index !== indexToRemove));

  return (
    <Fragment>
      <Dropzone onDrop={onDrop} multiple={multiple}>
        {({ getRootProps, getInputProps }) => (
          <div {...getRootProps()} className="single-file-upload">
            <input {...getInputProps()} />
            {uploadedFiles.length === 0 ? (
              <div className="dz-message needsclick dz-margin">
                <i className="fa fa-cloud-arrow-up fa-fade" />
                <h5>Drop {multiple ? "files" : "a file"} here or click to upload.</h5>
                <span className="note needsclick">
                  (This is just a demo dropzone. Selected files are <strong>not</strong> actually uploaded.)
                </span>
              </div>
            ) : (
              <div className="uploaded-files">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="file-preview-card">
                    {file.type.startsWith("image/") ? (
                      <Image
                        src={URL.createObjectURL(file)}
                        alt={file.name}
                        className="preview-image"
                        width={100}
                        height={100}
                        unoptimized
                      />
                    ) : (
                      <div className="file-icon">{file.name.split(".").pop()?.toUpperCase()} File</div>
                    )}
                    <div className="file-meta">
                      <p className="file-size">
                        <strong>{(file.size / 1024).toFixed(1)} KB</strong>
                      </p>
                      <p className="file-name text-truncate">
                        {file.name.length > 10 ? `${file.name.slice(0, 10)}...` : file.name}
                      </p>
                      <Button
                        color="transparent"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(index);
                        }}
                        className="remove-file"
                      >
                        Remove file
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Dropzone>
    </Fragment>
  );
};

export default CommonFileUpload;
