import { Component } from "react";

export class Counter extends Component {
  state = {
    counterData: 0,
  };

  addValue = () => {
    this.setState({ counterData: 5 });
  };

  render() {
    return (
      <div>
        <p>Counter value: {this.state.counterData}</p>
        <button onClick={this.addValue}>Increase value</button>
        <button>Dectease value</button>
      </div>
    );
  }
}
