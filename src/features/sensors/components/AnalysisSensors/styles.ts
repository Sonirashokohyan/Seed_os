import { breakpoints } from "@features/analysis/styles";
import styled from "styled-components";



export const AnalysisSensorsStyle = styled.div`
    display: flex;
    flex-direction: column;
    border-radius: 20px;
    padding:2rem 1rem;
    background-color: #fff;
    min-height: 95vh;
    width: 100%;

    @media (max-width: ${breakpoints.tablet}) {
        width: 100%;
        padding: 0.5rem;
        border-radius: 15px;
    }
`;


export const DivCardStyle = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-around;
    gap: 0.75rem;
    width: 100%;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    padding-bottom: 0.5rem;

    &::-webkit-scrollbar {
        display: none;
    }

    @media (max-width: ${breakpoints.tablet}) {
        gap: 0.5rem;
    }
`;

export const PaginationDiv = styled.div`
    display: flex;
    justify-content: center;
    width: 40%;
    align-self: end;

    @media (max-width: ${breakpoints.tablet}) {
        width: 100%;
    }
`;
