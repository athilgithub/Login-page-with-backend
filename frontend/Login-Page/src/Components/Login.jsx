import axios from 'axios';
import React, { Component } from 'react';

export class Login extends Component {
  state = {
    username: '',
    password: ''
  };

  handleLogin = async () => {
    try {
      const res = await axios.post(
        'http://localhost:1800/auth/login',
        this.state
      );
      alert(res.data.message);
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  render() {
    return (
      <div className="container">
        <div className="header">
          <div className="text">Login</div>

          <div className="input-field">
            Username
            <input
              type="text"
              onChange={(e) => this.setState({ username: e.target.value })}
            />
            Password
            <input
              type="password"
              onChange={(e) => this.setState({ password: e.target.value })}
            />
          </div>

          <div className="btn">
            <button onClick={this.handleLogin}>Login</button>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;
