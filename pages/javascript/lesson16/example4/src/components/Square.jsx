const Square = (props) => {
  const { index, onClick, value } = props;

  const handleClick = () => {
    onClick(index);
  };

  return (
    <button
      style={{
        width: "50px",
        height: "50px",
        display: "inline-block",
        margin: 0,
        padding: 0,
      }}
      onClick={handleClick}
    >
      {value}
    </button>
  );
};

export default Square;
