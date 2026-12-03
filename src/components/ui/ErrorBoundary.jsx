import { Component } from 'react';
import Button from './Button';
import './ErrorBoundary.css';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info?.componentStack);
  }

  handleReload = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <div className="error-boundary__inner">
            <h1>Something went wrong</h1>
            <p>An unexpected error occurred. Please return home or refresh the page.</p>
            <div className="error-boundary__actions">
              <Button type="button" variant="primary" size="lg" onClick={this.handleReload}>
                Back to Home
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={() => window.location.reload()}>
                Refresh
              </Button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
