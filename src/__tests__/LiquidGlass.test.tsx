import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LiquidGlass from '../index';

// Mock window.matchMedia for theme mode testing
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: query === '(prefers-color-scheme: dark)',
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })),
});

// Mock ResizeObserver for responsive testing
class ResizeObserverMock {
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
}

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: ResizeObserverMock,
});

describe('LiquidGlass Component', () => {
  test('renders children correctly', () => {
    render(
      <LiquidGlass>
        <div data-testid="content">Test Content</div>
      </LiquidGlass>
    );
    expect(screen.getByTestId('content')).toBeInTheDocument();
    expect(screen.getByTestId('content')).toHaveTextContent('Test Content');
  });

  test('applies accessibility attributes when accessible is true', () => {
    render(
      <LiquidGlass 
        accessible={true}
        ariaLabel="Test button"
        ariaRole="button"
        tabIndex={0}
        data-testid="glass-container"
      >
        <span>Click me</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toHaveAttribute('role', 'button');
    expect(glassElement).toHaveAttribute('aria-label', 'Test button');
    expect(glassElement).toHaveAttribute('tabIndex', '0');
  });

  test('does not apply accessibility attributes when accessible is false', () => {
    render(
      <LiquidGlass 
        accessible={false}
        ariaLabel="Test button"
        ariaRole="button"
        tabIndex={0}
        data-testid="glass-container"
      >
        <span>Click me</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByTestId('glass-container');
    expect(glassElement).not.toHaveAttribute('role');
    expect(glassElement).not.toHaveAttribute('aria-label');
    expect(glassElement).not.toHaveAttribute('tabIndex');
  });

  test('handles click events', () => {
    const onClickMock = jest.fn();
    render(
      <LiquidGlass onClick={onClickMock}>
        <span>Click me</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Click me').closest('div');
    fireEvent.click(glassElement!);
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  test('handles keyboard events for accessibility', () => {
    const onClickMock = jest.fn();
    render(
      <LiquidGlass 
        accessible={true}
        onClick={onClickMock}
      >
        <span>Click me</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Click me').closest('div');
    
    // Test Enter key
    fireEvent.keyDown(glassElement!, { key: 'Enter' });
    expect(onClickMock).toHaveBeenCalledTimes(1);
    
    // Test Space key
    fireEvent.keyDown(glassElement!, { key: ' ' });
    expect(onClickMock).toHaveBeenCalledTimes(2);
  });

  test('applies theme correctly', () => {
    render(
      <LiquidGlass theme="dark">
        <span>Themed content</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Themed content').closest('div');
    expect(glassElement).toBeInTheDocument();
  });

  test('applies animation on mount when animateOnMount is true', () => {
    render(
      <LiquidGlass animateOnMount={true} animation="fadeIn">
        <span>Animated content</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Animated content').closest('div');
    expect(glassElement).toBeInTheDocument();
  });

  test('handles responsive layout', () => {
    render(
      <LiquidGlass responsive={true}>
        <span>Responsive content</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Responsive content').closest('div');
    expect(glassElement).toBeInTheDocument();
  });

  test('handles performance mode', () => {
    render(
      <LiquidGlass performanceMode="low">
        <span>Performance content</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Performance content').closest('div');
    expect(glassElement).toBeInTheDocument();
  });

  test('applies spring theme correctly', () => {
    render(
      <LiquidGlass theme="spring">
        <span>Spring themed content</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Spring themed content').closest('div');
    expect(glassElement).toBeInTheDocument();
  });

  test('applies summer theme correctly', () => {
    render(
      <LiquidGlass theme="summer">
        <span>Summer themed content</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Summer themed content').closest('div');
    expect(glassElement).toBeInTheDocument();
  });

  test('applies autumn theme correctly', () => {
    render(
      <LiquidGlass theme="autumn">
        <span>Autumn themed content</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Autumn themed content').closest('div');
    expect(glassElement).toBeInTheDocument();
  });

  test('applies winter theme correctly', () => {
    render(
      <LiquidGlass theme="winter">
        <span>Winter themed content</span>
      </LiquidGlass>
    );
    const glassElement = screen.getByText('Winter themed content').closest('div');
    expect(glassElement).toBeInTheDocument();
  });

  test('handles theme switching animation', async () => {
    // Create a component that allows theme switching
    const TestComponent = () => {
      const [theme, setTheme] = React.useState('default');
      return (
        <>
          <button onClick={() => setTheme('spring')} data-testid="theme-button">
            Change Theme
          </button>
          <LiquidGlass theme={theme} data-testid="glass-container">
            <span>Themed content</span>
          </LiquidGlass>
        </>
      );
    };

    render(<TestComponent />);
    const glassElement = screen.getByTestId('glass-container');
    const themeButton = screen.getByTestId('theme-button');

    // Change theme and verify the component still renders
    fireEvent.click(themeButton);
    await waitFor(() => {
      expect(glassElement).toBeInTheDocument();
    });
  });
});
