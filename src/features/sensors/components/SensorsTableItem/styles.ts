import { breakpoints } from "@features/analysis/styles";
import styled from "styled-components";

export const TableItem = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    background-color: var(--color-dark);
    color: var(--color-background);
    padding: 0.8rem;
    border-bottom-left-radius: 30px;
    border-bottom-right-radius: 30px;
    z-index: 10;

    & div {
        display: flex;
        align-items: center;
        
        & p {
            display: flex;
            align-items: center;
            padding-bottom: 6px;
            padding-right: 2rem;
            padding-left: 0.5rem;
            font-size: 0.9rem;
        }
        
        & span {
            font-size: 1.2rem;
        }
    }

    @media (max-width: ${breakpoints.tablet}) {
        padding: 0.5rem;
        border-bottom-left-radius: 20px;
        border-bottom-right-radius: 20px;

        & div p {
            padding-right: 1rem;
            font-size: 0.8rem;
        }
    }
`;

export const Tablespanstyle = styled.span`
    font-size: 1rem !important;
    padding-right: 5px;

    @media (max-width: ${breakpoints.tablet}) {
        font-size: 0.9rem !important;
    }
`;
