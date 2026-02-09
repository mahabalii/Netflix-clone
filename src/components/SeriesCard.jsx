import "./Netflix.css";
import styles from "./Netflix.module.css";

export const SeriesCard = ({ data }) => {



  const { img_url, name, rating, description, cast, genre, watch_url } =
    data;

    const btn_style = {
      
        padding: "1.2rem 2.4rem",
        border: "none",
        fontSize: "1.6rem",
        backgroundColor: `${rating>= 8.5? "#0fed29ff" : "#a49a01"}`,
        color: "var( --bg-color)",
      
    }



  return (
    <li className="card">
      
      <div>
        <img src={img_url} alt="qot.jpg" />
      </div>
    
    <div className="card-content">

      <h2>Name: {name} </h2>
      <h3>
        Rating: <span className={`rating ${rating >= 8.5 ? styles.superhit : styles.average}`}> {rating}

        </span>
        </h3>
      <p className="text-3xl font-bold underline">Summary: {description} </p>
      <p>Genre: {genre}</p>
      <p>Cast: {cast}</p>
      <a href={watch_url} target="_blank">
        <button style={btn_style}> Watch Now </button>
      </a>
     </div>
    </li>
  );
};
