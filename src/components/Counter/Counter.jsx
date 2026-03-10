import { Component } from "react";

export class Counter extends Component {
  state = {
    counterData: 0,
  };

  increaseValue = () => {
    // this.setState({ counterData: 5 });
    //використовуємо цей метод якщо нам треба змінити значення не чіпаючи попереднього
    //якщо нам треба отримати нове значення використовуючи попереднє, то передаємо колбек
    this.setState((currentState) => ({
      counterData: currentState.counterData + 1,
    }));
  };

  decreaseValue = () => {
    // this.setState({ counterData: 0 });
    this.setState((currentState) => ({
      counterData: currentState.counterData - 1,
    }));
  };

  render() {
    return (
      <div>
        <p>Counter value: {this.state.counterData}</p>
        <button onClick={this.increaseValue}>Increase value</button>
        <button onClick={this.decreaseValue}>Decrease value</button>
      </div>
    );
  }
}
