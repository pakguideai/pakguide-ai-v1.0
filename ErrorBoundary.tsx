import React, { ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RefreshCw, Home, ShieldAlert } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error in PakGuide AI App:", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = "/";
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 font-sans">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-md text-center space-y-6">
            
            {/* Warning Icon Container */}
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-500 border border-amber-100 dark:border-amber-900/40 animate-pulse">
              <ShieldAlert className="h-7 w-7" />
            </div>

            {/* Error Message Header */}
            <div className="space-y-2">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                An Unexpected Error Occurred
              </h1>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                غیر متوقع خرابی پیش آگئی ہے
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                The application encountered an issue while loading. This might be temporary. Please reload the page or return to the main dashboard.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                onClick={this.handleReload}
                id="btn-error-reload"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-medium text-xs shadow-xs transition-colors cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Reload App / دوبارہ لوڈ کریں</span>
              </button>
              
              <button
                onClick={this.handleGoHome}
                id="btn-error-home"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-750 dark:text-slate-200 font-medium text-xs transition-colors cursor-pointer"
              >
                <Home className="h-3.5 w-3.5" />
                <span>Main Menu / ہوم مینو</span>
              </button>
            </div>

            {/* Technical Information Details */}
            {this.state.error && (
              <details className="text-left bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-150 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400 transition-all cursor-pointer">
                <summary className="font-semibold text-xs text-slate-600 dark:text-slate-400 select-none pb-1">
                  Technical Details (تکنیکی تفصیلات)
                </summary>
                <div className="mt-2 overflow-x-auto whitespace-pre-wrap max-h-32 leading-relaxed">
                  {this.state.error.toString()}
                  {this.state.errorInfo && this.state.errorInfo.componentStack}
                </div>
              </details>
            )}

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
