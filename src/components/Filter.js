const Filter = ({ setTitleFilter, setNoteFilter }) => {
  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Filtrer par titre"
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Filtrer par note"
        onChange={(e) => setNoteFilter(e.target.value)}
        style={{ marginLeft: "10px" }}
      />
    </div>
  );
};

export default Filter;
