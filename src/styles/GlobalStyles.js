import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  body {
    margin: 0;
    background-color: #121212;
    color: white;
    font-family: Arial, sans-serif;
  }

  a {
    text-decoration: none;
  }
`;

export default GlobalStyles;