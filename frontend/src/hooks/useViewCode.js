import { useState } from "react";

function useViewCode() {

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleView = (file) => {

    setSelectedFile(file);

    setShowViewModal(true);

  };

  const handleCloseView = () => {

    setSelectedFile(null);

    setShowViewModal(false);

  };

  return {

    showViewModal,

    selectedFile,

    handleView,

    handleCloseView,

  };

}

export default useViewCode;