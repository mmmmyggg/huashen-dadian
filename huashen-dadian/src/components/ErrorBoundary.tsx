import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('化神大典 · 灵气紊乱:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="min-h-screen flex items-center justify-center bg-[#08041A] p-8">
            <div className="text-center max-w-md">
              <div className="text-4xl mb-4">⚡</div>
              <h2 className="text-[#C9A86C] text-xl tracking-wider mb-2">
                灵气紊乱 · 暂不可览
              </h2>
              <p className="text-[#C9A86C]/40 text-sm leading-relaxed">
                天道运转偶有波折，请刷新页面重试。若问题持续，请检查浏览器控制台。
              </p>
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.reload();
                }}
                className="mt-6 px-6 py-2 rounded-full border border-[#C9A86C]/30 text-[#C9A86C]/60 hover:text-[#C9A86C] hover:border-[#C9A86C]/60 transition-all text-sm tracking-wider"
              >
                重 聚 灵 气
              </button>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
