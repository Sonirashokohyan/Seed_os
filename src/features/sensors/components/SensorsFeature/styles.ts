import styled from "styled-components";
import { breakpoints } from "@features/analysis/styles";


export const GreenHouse = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background-size: cover;
    background-position: center;
    min-height: 100vh;

    @media (max-width: ${breakpoints.tablet}) {
        padding: 0.5rem;
    }
`;