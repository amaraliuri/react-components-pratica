import React, { Component } from "react";
import { USERSAPI } from "../../api";
import './styles.css';

class Details extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      load: true,
      error: null,
    };
  }

  componentDidMount() {
    this.loadUser();
  }

  async loadUser() {
    try {
      const apiResponse = await fetch(USERSAPI);
      if (!apiResponse.ok) throw new Error('ERRO response!!');
      
      const json = await apiResponse.json();
      this.setState({ user: json.results[0], load: false });
    } catch (e) {
      this.setState({ error: e, load: false });
    }
  }

  render() {
    const { user, load, error } = this.state;

    return (
      <div className="details-container">
        <h2 className="titulo-sessao">Card detalhado</h2>
        
        {load ? (
          <p>Carregando Detalhes...</p>
        ) : error ? (
          <p>Erro: {error.message}</p>
        ) : (
          <div className="details-card">
            
            <div className="details-header">
              <img className="image" src={user.picture.large} alt="Foto do usuário" />
              <div className="details-title">
                <h3>{user.name.title} {user.name.first} {user.name.last}</h3>
                <p>{user.dob.age} anos</p>
              </div>
            </div>
        
            <div className="details-body">
              <div className="details-section">
                <h4>CONTATO</h4>
                <p><strong>Fixo:</strong> {user.phone}</p>
                <p><strong>Celular:</strong> {user.cell}</p>
              </div>
              
              <div className="details-section">
                <h4>LOCALIZAÇÃO</h4>
                <p><strong>Cidade/UF:</strong> {user.location.city} - {user.location.state}</p>
                <p><strong>Endereço:</strong> {user.location.street.name}, {user.location.street.number}</p>
              </div>
            </div>

          </div>
        )}
      </div>
    );
  }
}
export default Details;