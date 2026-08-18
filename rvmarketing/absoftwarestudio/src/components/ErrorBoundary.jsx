import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-24 text-center">
          <div>
            <h1 className="text-3xl font-semibold text-brand-dark">Something went wrong</h1>
            <p className="mt-4 text-slate-600">We encountered an error while loading the page. Please try refreshing or check the browser console for details.</p>
            <pre className="mt-6 overflow-x-auto rounded-3xl bg-slate-100 p-6 text-left text-sm text-slate-800">
              {this.state.error?.message}
            </pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
