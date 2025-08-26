import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  :root {
    --background-color: #ffffff;
    --text-color: #333333;
    --border-color: #dddddd;
    --header-background: #f8f9fa;
    --row-hover: #f0f0f0;
    --row-even: #fafafa;
    --converter-background: #f9f9f9;
    --result-background: #e9f7ef;
    --result-border: #28a745;
    --result-text: #155724;
    --error-background: #f8d7da;
    --error-border: #f5c6cb;
    --error-text: #721c24;
  }

  [data-theme='dark'] {
    --background-color: #1a1a1a;
    --text-color: #ffffff;
    --border-color: #444444;
    --header-background: #2a2a2a;
    --row-hover: #3a3a3a;
    --row-even: #252525;
    --converter-background: #2a2a2a;
    --result-background: #1e3a2e;
    --result-border: #2d8a4a;
    --result-text: #a0d9bb;
    --error-background: #3a1a1e;
    --error-border: #8a3a3e;
    --error-text: #e0a0a5;
  }

  body {
    margin: 0;
    padding: 0;
    background-color: var(--background-color);
    color: var(--text-color);
    transition: background-color 0.3s, color 0.3s;
  }

  * {
    box-sizing: border-box;
  }
`;
