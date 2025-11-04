import styled from "styled-components";
const breakpoints = {
    desktop: '1200px',
    laptop: '1100px',
    tablet: '768px',
    mobile: '480px'
  };




export const AnaCArdDiv = styled.div<{ bgColor?: string }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 20px;
    height: 5.5rem;
    flex: 0 0 auto;
    border: none;
    background-color: ${({ bgColor }) => bgColor || 'var(--color-primary)'};
    scroll-snap-align: start;
    transition: all 0.3s ease;
    width: 20%;

    @media (min-width: ${breakpoints.desktop}) {
        height: 6rem;
        min-width: 220px;
    }

    /* Laptop */
    @media (max-width: ${breakpoints.desktop}) and (min-width: ${breakpoints.laptop}) {
        height: 5.5rem;
        min-width: 150px;
    }

    /* Tablet */
    @media (max-width: ${breakpoints.laptop}) and (min-width: ${breakpoints.tablet}) {
        height: 5rem;
        min-width: 120px;
    }

    /* Large Mobile */
    @media (max-width: ${breakpoints.tablet}) and (min-width: ${breakpoints.mobile}) {
        height: 4.5rem;
        min-width: 100px;
    }

    /* Small Mobile */
    @media (max-width: ${breakpoints.mobile}) {
        height: 4rem;
        min-width: 80px;
    }
`;

export const AnaDiv = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 0.75rem;
    width: 50%;
    height: 100%;
    color: var(--color-background);

    & h5 {
        font-weight: 500;
        font-size: 0.75rem;
        margin-bottom: 0.25rem;
    }

    & p {
        font-size: 0.85rem;
        margin-top: 0.1rem;
    }

    & span {
        font-size: 1.1rem;
        font-weight: 500;
    }

    @media (max-width: ${breakpoints.laptop}) {
        padding: 0 0.5rem;
        
        & h5 {
            font-size: 0.6rem;
        }
        
        & p {
            font-size: 0.8rem;
        }
        
        & span {
            font-size: 1rem;
        }
    }
`;

export const AnaDiv2 = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 0.5rem;
    width: 50%;
    height: 100%;

    & img {
        height: 80%;
        object-fit: contain;
    }

    @media (max-width: ${breakpoints.laptop}) {
        & img {
            max-height: 60px;
        }
    }
`;