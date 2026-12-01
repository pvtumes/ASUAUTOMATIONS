import { Component } from 'react';
import Container from './Container';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white py-24 text-[#0B2239]">
          <Container>
            <div className="max-w-xl border border-[#D5DCE4] border-l-4 border-l-[#E86400] bg-[#F6F7F9] p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[#475569]">
                Application Notice
              </p>
              <h1 className="mt-2 text-2xl font-bold">Unable to render this view</h1>
              <p className="mt-3 text-sm text-[#475569]">
                An unexpected client error occurred. Reload the page to return to the ASU
                Automations catalog.
              </p>
              <button
                type="button"
                onClick={() => window.location.assign('/')}
                className="mt-6 bg-[#0B2239] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1A3A5C]"
              >
                Return to Home
              </button>
            </div>
          </Container>
        </div>
      );
    }

    return this.props.children;
  }
}
