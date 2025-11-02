import { memo, useCallback } from "react";

const SearchPagination = memo((props) => {
  const { input, setInput } = props;

  const handleChange = useCallback(
    (e) => {
      setInput(e.target.value);
    },
    [setInput]
  );

  return (
    <div className="search-input">
      <input
        type="text"
        placeholder="search a recipe"
        value={input}
        onChange={handleChange}
      />
    </div>
  );
});

SearchPagination.displayName = "SearchPagination";

export default SearchPagination;
