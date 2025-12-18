// Write your code here
import {Component} from 'react'
import './index.css'

class Speedometer extends Component {
  state = {count: 0}

  onAccelerate = () => {
    this.setState(prevState => {
      if (prevState.count < 200) {
        return {count: prevState.count + 10}
      }
    })
  }

  onApplyBrake = () => {
    this.setState(prevState => {
      if (prevState.count > 0) {
        return {count: prevState.count - 10}
      }
    })
  }

  render() {
    const {count} = this.state
    return (
      <div className="Speedometer-container">
        <h1 className="heading">SPEEDOMETER</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          className="image"
          alt="speedometer"
        />
        <h1 className="desctiption">speed is {count}mph</h1>
        <p className="warning">Min Limit is 0mph, Max Limit is 200mph</p>
        <div>
          <button className="Accelerate-button" onClick={this.onAccelerate}>
            Accelerate
          </button>
          <button className="Applybrake-button" onClick={this.onApplyBrake}>
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}

export default Speedometer

/*
git config --global user.email naikc8468@gmail.com
 git remote add origin https://github.com/Chetannaik-9535/Speedometer.git
*/