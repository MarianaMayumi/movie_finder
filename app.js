
const Movie = (props) => {
  const { Title, Year, imdbID, Type, Poster } = props.movie;
  return (
    <div className="row">
      <div className="col-4 col-md-3 mb-3">
        <a href={`https://www.imdb.com/title/${imdbID}/`} target="_blank">
          <img src={Poster} className="img-fluid" />
        </a>
      </div>
      <div className="col-8 col-md-9 mb-3">
        <a href={`https://www.imdb.com/title/${imdbID}/`} target="_blank">
          <h4>{Title}</h4>
          <p>{Type} | {Year}</p>
        </a>
      </div>
    </div>
  );
};

const checkStatus = (response) => {
  if (response.ok) return response;
  throw new Error("Request failed: " + response.status);
};
const json = (response) => response.json();

class MovieFinder extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      searchTerm: "",
      results: [],
      error: ""
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event) {
    this.setState({ searchTerm: event.target.value });
  }

  handleSubmit(event) {
    event.preventDefault();
    let searchTerm = this.state.searchTerm.trim();
    if (!searchTerm) return;

    const API_KEY = "COLOQUE_SUA_API_KEY_AQUI";

    fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`)
      .then(checkStatus)
      .then(json)
      .then(data => {
        if (data.Response === "False") {
          throw new Error(data.Error);
        }
        if (data.Response === "True" && data.Search) {
          this.setState({ results: data.Search, error: "" });
        }
      })
      .catch(err => {
        this.setState({ error: err.message, results: [] });
      });
  }

  render() {
    const { searchTerm, results, error } = this.state;

    return (
      <div className="container">
        <div className="row">
          <div className="col-12">

            <form onSubmit={this.handleSubmit} className="form-inline my-4">
              <input
                type="text"
                className="form-control mr-sm-2"
                placeholder="frozen"
                value={searchTerm}
                onChange={this.handleChange}
              />
              <button type="submit" className="btn btn-primary">Submit</button>
            </form>

            {(() => {
              if (error) return <div className="alert alert-danger">{error}</div>;
              return results.map(movie => (
                <Movie key={movie.imdbID} movie={movie} />
              ));
            })()}

          </div>
        </div>
      </div>
    );
  }
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(<MovieFinder />);
