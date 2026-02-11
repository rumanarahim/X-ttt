import React, { Component } from 'react'

export default class SetDifficultyLevel extends Component {
	constructor (props) {
		super(props)

		this.state = {}
	}

	render () {
		return (
			<div id='SetDifficultyLevel'>

				<h1>Choose difficulty level</h1>

				<button type='submit' onClick={() => this.props.onSetDifficultyLevel('easy')} className='button long'><span>Easy <span className='fa fa-caret-right'></span></span></button><br />
				<button type='submit' onClick={() => this.props.onSetDifficultyLevel('medium')} className='button long'><span>Medium <span className='fa fa-caret-right'></span></span></button><br />
				<button type='submit' onClick={() => this.props.onSetDifficultyLevel('hard')} className='button long'><span>Hard <span className='fa fa-caret-right'></span></span></button>

			</div>
		)
	}
}
