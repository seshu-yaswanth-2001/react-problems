import { useState } from "react";

import Nested from "./Nested";
import explorer from "./data";
import useTraverseTree from "./Hooks/useTraverseTree";

const NestedApp = () => {
  const [folderData, setFolderData] = useState(explorer);

  const { insertNode } = useTraverseTree();

  const handleInsertNode = (folderId, item, isFolder) => {
    const finalTree = insertNode(folderData, folderId, item, isFolder);
    return finalTree;
  };

  return (
    <div>
      <Nested handleInsertNode={handleInsertNode} folderData={folderData} />
    </div>
  );
};

export default NestedApp;
