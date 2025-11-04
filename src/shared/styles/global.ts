import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  :root {
    --color-background: #F1F1F1;
    --color-dark: #37474F;
    --color-primary: #09BD3C;
    --color-secondary: #90A4AE;
    --color-error: #E64A19;
    --color-info: #1565C0;
    --color-dark-transparent:rgba(55, 71, 79, 0.44);
  }
`;

export default GlobalStyle;
