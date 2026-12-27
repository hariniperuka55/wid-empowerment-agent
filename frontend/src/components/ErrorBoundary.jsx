import { Component } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'
import { translate } from '../i18n'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (!this.state.hasError) return this.props.children
    const lang = document.documentElement.lang || 'en'
    return (
      <div className="sakhi-state-card" role="alert">
        <AlertTriangle size={28} aria-hidden="true" />
        <h2>{translate(lang, 'errors.boundaryTitle')}</h2>
        <p>{translate(lang, 'errors.boundaryDesc')}</p>
        <button
          type="button"
          className="solid"
          onClick={() => this.setState({ hasError: false })}
        >
          <RotateCcw size={16} aria-hidden="true" />
          {translate(lang, 'common.retry')}
        </button>
      </div>
    )
  }
}
