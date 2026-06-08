const SearchBox = ({ value, onChange }) => {
  return (
    <input
      value={value}
      placeholder="Search..."
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default SearchBox;
