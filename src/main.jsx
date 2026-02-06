export default function Main(props) {
  return (
    <main>
      <div className="maindiv">
        <img
          src={props.entry.img.src}
          alt={props.entry.img.alt}
          className="main-img"
        />

        <div className="container">
          <div className="location">
            <span className="country">{props.entry.country}</span>
            <a
              href={props.entry.maplink}
              target="_blank"
              rel="noreferrer"
              className="map-link"
            >
              View on Google Maps
            </a>
          </div>

          <h1 className="title">{props.entry.title}</h1>

          <p className="dates">{props.entry.dates}</p>

          <p className="description">{props.entry.text}</p>
        </div>
      </div>
    </main>
  );
}
