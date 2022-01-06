/* eslint-disable react/prop-types */
import {
  UploadTaskSnapshot,
  UploadTask,
  StorageReference,
} from 'firebase/storage';
import { MDBProgress, MDBProgressBar, MDBSpinner } from 'mdb5-design-system';
import { useStorageTask } from 'reactfire';
interface IUploadProps {
  uploadTask: UploadTask | undefined;
  storageRef: StorageReference | undefined;
}

export const UploadProgress = ({ uploadTask, storageRef }: IUploadProps) => {
  const { status, data: uploadProgress } = useStorageTask<UploadTaskSnapshot>(
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    uploadTask!,
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    storageRef!,
  );

  if (status === 'loading') {
    return (
      <MDBSpinner className="mx-2" color="info">
        <span className="visually-hidden">Loading...</span>
      </MDBSpinner>
    );
  }

  const { bytesTransferred, totalBytes } = uploadProgress;

  const percentComplete =
    Math.round(100 * (bytesTransferred / totalBytes)) + '%';
  console.log(`Uploading image: ${percentComplete} complete`);
  return (
    <MDBProgress>
      <MDBProgressBar
        bgColor="info"
        width="100"
        valuemin={0}
        valuemax={percentComplete}
      />
    </MDBProgress>
  );
};
