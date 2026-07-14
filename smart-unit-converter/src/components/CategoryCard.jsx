import { FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function CategoryCard({ icon, name }) {
  const navigate = useNavigate();

 const handleClick = () => {
  if (name === "Length") {
    navigate("/length");
  } else if (name === "Weight") {
    navigate("/weight");
  } else if (name === "Temperature") {
    navigate("/temperature");
  } else if (name === "Time"){
    navigate("/time");
  } else if (name === "Volume"){
    navigate("/volume");
  } else if (name === "Speed"){
    navigate("/speed");
  } else if (name === "Area"){
    navigate("/area");
  } else if (name === "Data Storage") {
  navigate("/data-storage");
  } else if (name === "Energy") {
  navigate("/energy");
  } else if (name === "Pressure") {
  navigate("/pressure");
}
};

  return (
    <div className="card" onClick={handleClick}>
      <div className="card-left">
        <span>{icon}</span>
        <h3>{name}</h3>
      </div>

      <FaChevronRight className="arrow" />
    </div>
  );
}

export default CategoryCard;