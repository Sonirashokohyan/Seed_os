import styled from "styled-components";

export const DevicesDiv = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 95vh;
    width: 100%;
    border-radius: 20px;
    background-color: var(--color-background);
    padding: 2rem;
    gap: 1.5rem;

    @media (max-width: 1200px) {
        padding: 1rem;
    }
`;


export const ContentContainer = styled.div`
    width: 100%;
    max-width: 1200px;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    padding: 2rem;
    background-color: white;
    margin-block: 1rem 3rem;
    display: flex;
    flex-direction: column;

    @media (max-width: 768px) {
        padding: 1rem;
    }
`;

export const TableContainer = styled.div`
    width: 100%;
    flex-grow: 1;
`;

export const Title = styled.h3`
    color: #2c3e50;
    font-size: 1.5rem;
    margin-bottom: .5rem;
    font-weight: 600;
    border-bottom: 1px solid #eee;
    padding-bottom: 1rem;
`;

export const ConnectionBadge = styled.span`
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 16px;
    font-size: 0.75rem;
    font-weight: 600;
    background-color: #e5f7ed;
    color: #10b981;
`;

export const PaginationDiv = styled.div`
    position: absolute;
    bottom: 40px;
    right: 45px;
`;
