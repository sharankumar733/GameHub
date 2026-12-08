import { Component, ErrorInfo, ReactNode } from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  declare public props: Readonly<ErrorBoundaryProps>;
  public state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = error.message || 'An unexpected application error occurred.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed?.error) {
        readable = `Database access error (${parsed.operationType || 'operation'}): ${parsed.error}`;
      }
    } catch {
      // keep raw message
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050508] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full glass-panel rounded-3xl p-8 text-center space-y-5 border border-[#A020F0]/50 shadow-[0_0_40px_rgba(160,32,240,0.22)]">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#100C18] border border-[#A020F0]/60 flex items-center justify-center shadow-[0_0_20px_rgba(160,32,240,0.35)]">
              <ShieldAlert className="w-8 h-8 text-[#C45AFF]" />
            </div>
            <div className="space-y-2">
              <h1 className="font-display font-black text-2xl text-white tracking-tight">
                GAME<span className="text-gamehub-gradient">HUB</span>
              </h1>
              <p className="text-sm text-[#B8B4C2] leading-relaxed">
                {this.state.message}
              </p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl neon-glow-btn text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reload GAMEHUB</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
