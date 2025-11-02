import { useState } from "react";

const Nested = (props) => {
  const { folderData, handleInsertNode = () => {} } = props;
  const [expand, setExpand] = useState(false);
  const [showInput, setShowInput] = useState({
    visible: false,
    isFolder: false,
  });

  const handleNew = (e, isFolder) => {
    e.stopPropagation();
    setExpand(true);
    setShowInput({
      visible: true,
      isFolder,
    });
  };

  const onAddNew = (e) => {
    if (e.keyCode === 13 && e.target.value) {
      handleInsertNode(folderData.id, e.target.value, showInput.isFolder);
      setShowInput({ ...showInput, visible: false });
    }
  };

  if (folderData.isFolder) {
    return (
      <div className="folder-container">
        {/* Top folder */}
        <div className="folder" onClick={() => setExpand((prev) => !prev)}>
          <span>📁{folderData.name}</span>

          {/* buttons */}
          <div className="button">
            <button onClick={(e) => handleNew(e, true)}>Folder +</button>
            <button onClick={(e) => handleNew(e, false)}>File +</button>
          </div>
        </div>

        {/* Nested folder */}
        <div className={`nested-folder ${expand ? "active" : ""}`}>
          {showInput.visible && (
            <div className="input-container">
              <span>{showInput.isFolder ? "📁" : "📄"}</span>
              <input
                className="input"
                type="text"
                placeholder={showInput.isFolder ? "Folder Name" : "File Name"}
                autoFocus
                onKeyDown={onAddNew}
                onBlur={() => setShowInput({ ...showInput, visible: false })}
              />
            </div>
          )}
          {folderData.items.map((folder, index) => {
            return (
              <Nested
                key={index}
                folderData={folder}
                handleInsertNode={handleInsertNode}
              />
            );
          })}
        </div>
      </div>
    );
  } else {
    return <span className="file">📄{folderData.name}</span>;
  }
};

export default Nested;
