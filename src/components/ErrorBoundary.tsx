import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Meridian ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-[#141414] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-black/[0.08] bg-[#fafafa] p-6 text-center">
            <h1 className="text-[20px] font-semibold tracking-tight text-[#141414]">
              Something went wrong
            </h1>
            <p className="mt-2 text-[14px] text-[#525252] leading-relaxed">
              Meridian encountered an unexpected error while syncing workspace data.
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.href = '/';
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#141414] text-white text-[14px] font-medium hover:bg-[#262626] cursor-pointer"
            >
              Return home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
