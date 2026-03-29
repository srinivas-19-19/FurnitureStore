import React, { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('3D Canvas Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[420px] w-full items-center justify-center rounded-[2rem] border border-white/60 bg-[linear-gradient(135deg,rgba(255,250,244,0.96),rgba(238,228,214,0.84))] p-8 text-center shadow-showroom">
          <div>
            <p className="eyebrow justify-center">Interactive Preview</p>
            <h2 className="mt-5 text-4xl text-ink md:text-5xl">The 3D scene needs a quick reset.</h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-smoke md:text-base">
              The storefront is still available below, and the live 3D experience can be restored with a refresh.
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
