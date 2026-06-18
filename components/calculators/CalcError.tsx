'use client';
import { Component, type ReactNode } from 'react';

interface Props { children: ReactNode; calcName?: string; }
interface State { hasError: boolean; error?: Error; }

/**
 * Error boundary — wraps each calculator widget.
 * If a widget crashes (bad input, edge case), shows a fallback
 * instead of breaking the whole page.
 */
export class CalcError extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center p-12 text-gray-400">
          <div className="text-4xl mb-3">⚠️</div>
          <p className="font-semibold text-sm text-gray-600 dark:text-gray-300">
            Something went wrong with this calculator
          </p>
          <p className="text-xs mt-1 text-gray-400">Try refreshing the page</p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 px-4 py-2 bg-teal-600 text-white text-xs font-semibold rounded-xl hover:bg-teal-700 transition-all"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
