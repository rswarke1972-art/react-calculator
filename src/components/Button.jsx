function Button({ label, onClick }) {

  return (

    <button
      className="calc-button"
      onClick={() => onClick(label)}
    >
      {label}
    </button>

  );

}

export default Button;