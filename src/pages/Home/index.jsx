import react, {Component} from "react";
import { USERSAPI } from "../../api";
import Card from "../../components/Card";

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      load: true,
      error: null,
    };
  }
  componentDidMount() {
    this.loadUsers();
  }

  async loadUsers() {
    try {
      const apiResponse = await fetch(USERSAPI + "/?results=10");
      if (!apiResponse.ok) throw new Error('ERRO response!!');
      
      const json = await apiResponse.json();
      this.setState({ users: json.results, load: false });
    } catch (e) {
      this.setState({ error: e, load: false });
    }
  }

  render() {
    return (
      <div className="App">
        {this.state.load ? (
          <p>Carregando...</p>
        ) : this.state.error ? (
          <p>Erro: {this.state.error.message}</p>
        ) : (
          <div className="card-box">
            {this.state.users.map((item, index) => (
              <Card key={index} user={item} />
            ))}
          </div>
        )}
      </div>
    );
  }
}
export default Home;