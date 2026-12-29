import { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      value: null,
      name: ''
    };
  }

  updateCount() {
    this.setState({
      count: this.state.count + 1,
    });
  }

  render() {
    return (
      <div>
        <p> Click {this.state.count} times</p>
        <button onClick={this.updateCount.bind(this)}>Click</button>
      </div>
    );
  }
}

export default App;
