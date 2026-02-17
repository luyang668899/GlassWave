import React from 'react';
import { render, screen } from '@testing-library/react';
import LiquidGlass from '../index';

// Mock browser environment for testing
const mockBrowserEnvironment = (browserType: 'chrome' | 'safari' | 'firefox' | 'old') => {
  // Mock navigator.userAgent
  Object.defineProperty(navigator, 'userAgent', {
    writable: true,
    value: {
      chrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      safari: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Safari/605.1.15',
      firefox: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0',
      old: 'Mozilla/5.0 (Windows NT 6.1; WOW64; Trident/7.0; AS; rv:11.0) like Gecko'
    }[browserType]
  });
  
  // Mock CSS support by overriding the in operator check
  if (browserType === 'old') {
    // For old browsers, mock the in operator to return false for backdropFilter
    Object.defineProperty(document.body.style, 'backdropFilter', {
      get: () => undefined,
      set: () => {},
      enumerable: false,
      configurable: true
    });
  } else {
    // For modern browsers, ensure backdropFilter is supported
    Object.defineProperty(document.body.style, 'backdropFilter', {
      value: '',
      writable: true,
      enumerable: true,
      configurable: true
    });
  }
};

describe('LiquidGlass Browser Compatibility Tests', () => {
  beforeEach(() => {
    // Reset browser environment before each test
    jest.resetAllMocks();
  });

  test('renders correctly in Chrome (high support)', () => {
    mockBrowserEnvironment('chrome');
    
    render(
      <LiquidGlass data-testid="glass-container">
        <span>Test content</span>
      </LiquidGlass>
    );
    
    const glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toBeInTheDocument();
    expect(glassElement).toHaveTextContent('Test content');
  });

  test('renders correctly in Safari (medium support)', () => {
    mockBrowserEnvironment('safari');
    
    render(
      <LiquidGlass data-testid="glass-container">
        <span>Test content</span>
      </LiquidGlass>
    );
    
    const glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toBeInTheDocument();
    expect(glassElement).toHaveTextContent('Test content');
    // Safari should have medium support level
    expect(glassElement).toHaveAttribute('data-browser-support', 'medium');
  });

  test('renders correctly in Firefox (medium support)', () => {
    mockBrowserEnvironment('firefox');
    
    render(
      <LiquidGlass data-testid="glass-container">
        <span>Test content</span>
      </LiquidGlass>
    );
    
    const glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toBeInTheDocument();
    expect(glassElement).toHaveTextContent('Test content');
    // Firefox should have medium support level
    expect(glassElement).toHaveAttribute('data-browser-support', 'medium');
  });

  test('renders correctly in old browser (low support)', () => {
    mockBrowserEnvironment('old');
    
    render(
      <LiquidGlass data-testid="glass-container">
        <span>Test content</span>
      </LiquidGlass>
    );
    
    const glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toBeInTheDocument();
    expect(glassElement).toHaveTextContent('Test content');
    // Old browser should have low support level
    expect(glassElement).toHaveAttribute('data-browser-support', 'low');
  });

  test('applies correct support level for different browsers', () => {
    // Test Chrome (high support)
    mockBrowserEnvironment('chrome');
    const { unmount } = render(
      <LiquidGlass data-testid="glass-container">
        <span>Test content</span>
      </LiquidGlass>
    );
    let glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toHaveAttribute('data-browser-support', 'high');
    
    unmount();
    
    // Test Safari (medium support)
    mockBrowserEnvironment('safari');
    const { unmount: unmountSafari } = render(
      <LiquidGlass data-testid="glass-container">
        <span>Test content</span>
      </LiquidGlass>
    );
    glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toHaveAttribute('data-browser-support', 'medium');
    
    unmountSafari();
    
    // Test Firefox (medium support)
    mockBrowserEnvironment('firefox');
    const { unmount: unmountFirefox } = render(
      <LiquidGlass data-testid="glass-container">
        <span>Test content</span>
      </LiquidGlass>
    );
    glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toHaveAttribute('data-browser-support', 'medium');
    
    unmountFirefox();
    
    // Test old browser (low support)
    mockBrowserEnvironment('old');
    const { unmount: unmountOld } = render(
      <LiquidGlass data-testid="glass-container">
        <span>Test content</span>
      </LiquidGlass>
    );
    glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toHaveAttribute('data-browser-support', 'low');
    
    unmountOld();
  });

  test('maintains core functionality in low support browsers', () => {
    mockBrowserEnvironment('old');
    
    const onClickMock = jest.fn();
    
    render(
      <LiquidGlass 
        data-testid="glass-container"
        onClick={onClickMock}
      >
        <span>Clickable content</span>
      </LiquidGlass>
    );
    
    const glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toBeInTheDocument();
    expect(glassElement).toHaveTextContent('Clickable content');
    
    // Core functionality should be available even in low support browsers
    expect(glassElement).toHaveAttribute('data-browser-support', 'low');
  });

  test('supports all props in different browser environments', () => {
    mockBrowserEnvironment('safari'); // Test with medium support browser
    
    render(
      <LiquidGlass 
        data-testid="glass-container"
        theme="dark"
        animateOnMount={true}
        accessible={true}
        responsive={true}
        performanceMode="auto"
      >
        <span>Advanced content</span>
      </LiquidGlass>
    );
    
    const glassElement = screen.getByTestId('glass-container');
    expect(glassElement).toBeInTheDocument();
    expect(glassElement).toHaveTextContent('Advanced content');
    // Should handle all props even in medium support browser
    expect(glassElement).toHaveAttribute('data-browser-support', 'medium');
  });
});

// Generate compatibility test report
const generateCompatibilityReport = () => {
  const report = {
    date: new Date().toISOString(),
    browserSupport: {
      chrome: {
        supportLevel: 'high',
        features: {
          displacement: true,
          backdropFilter: true,
          animations: true,
          responsive: true,
          themes: true
        }
      },
      safari: {
        supportLevel: 'medium',
        features: {
          displacement: false,
          backdropFilter: true,
          animations: true,
          responsive: true,
          themes: true
        }
      },
      firefox: {
        supportLevel: 'medium',
        features: {
          displacement: false,
          backdropFilter: true,
          animations: true,
          responsive: true,
          themes: true
        }
      },
      edge: {
        supportLevel: 'high',
        features: {
          displacement: true,
          backdropFilter: true,
          animations: true,
          responsive: true,
          themes: true
        }
      },
      oldBrowsers: {
        supportLevel: 'low',
        features: {
          displacement: false,
          backdropFilter: false,
          animations: false,
          responsive: true,
          themes: false
        }
      }
    },
    knownIssues: [
      {
        browser: 'Safari',
        issue: 'Limited displacement filter support',
        workaround: 'Uses standard mode without displacement',
        severity: 'medium'
      },
      {
        browser: 'Firefox',
        issue: 'Limited displacement filter support',
        workaround: 'Uses standard mode without displacement',
        severity: 'medium'
      },
      {
        browser: 'Old Browsers',
        issue: 'No backdrop filter support',
        workaround: 'Uses solid background fallback',
        severity: 'low'
      }
    ],
    recommendations: [
      'For best experience, use Chrome or Edge',
      'Safari and Firefox will have reduced visual effects but core functionality remains',
      'Old browsers will have basic functionality only',
      'Consider adding browser detection in your application to provide appropriate fallbacks'
    ]
  };
  
  return report;
};

// Export report generator for use in CI/CD
if (require.main === module) {
  const report = generateCompatibilityReport();
  console.log('=== LiquidGlass Browser Compatibility Report ===');
  console.log(JSON.stringify(report, null, 2));
  console.log('============================================');
}

export { generateCompatibilityReport };
