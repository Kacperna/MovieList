
function KartaFilmu(props) {
  return (
    <div className="karta-filmu">
      <div className="plakat">
          <img
            src={`https://image.tmdb.org/t/p/w500${props.plakat}`}
          />
      </div>

      <h3>{props.tytul}</h3>
      <p>{props.rok}</p>

      {props.ocena && <p>★ {props.ocena}</p>}
    </div>
  );
}

export default KartaFilmu;
