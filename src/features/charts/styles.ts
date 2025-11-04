import styled from "styled-components";

export const ChartsDiv = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 95vh;
    width: 100%;
    border-radius: 20px;
    background-color: var(--color-background);
    padding: 1rem;

    @media (max-width: 1200px) {
        padding: 0.5rem;
    }
`;


export const GobackIcon = styled.span`
    position: absolute;
    top: 10px;
    right: 15px;
    color: var(--color-light-gray);
    cursor: pointer;
    &:hover{
        cursor: pointer;
        color: var(--color-black);
    }

    @media (max-width: 768px) {
        top: 5px;
        right: 10px;
    }
`;

export const UpperDiv = styled.div`
    display: flex;
    align-items: flex-start;
    border-bottom: 2px solid gray;
    padding-bottom: 1rem;
    width: 95%;
    gap: 1rem;
    /* flex-wrap: wrap; */

    @media (max-width: 1024px) {
        flex-direction: column;
        align-items: center;
    }
`;

export const ImageDiv = styled.div`
    display: flex;
    flex-direction: column;
    height: 8rem;   
    min-width: 12rem;
    border:1px solid gray;
    border-radius: 20px;
    overflow: hidden;
    text-align: center;
    & img{
        height: 75%;
        width: 100%;
        object-fit: cover;
    }

    @media (max-width: 768px) {
        height: 6rem;
        min-width: 10rem;
    }
`;

export const InfoDiv = styled.div`
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    gap: .5rem;
    width: 100%;

    @media (max-width: 1024px) {
        width: 100%;
    }
`;

export const InfoUpper = styled.div`
    display: flex;
    justify-content: space-between;
    border: 1px solid gray;
    border-radius: 10px;
    padding: 1rem .5rem;
    flex-wrap: wrap;
    gap: 0.5rem;

    @media (max-width: 1200px) {
        justify-content: space-around;
    }

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        gap: 1rem;
    }
`;

export const InfoUpperDiv = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 120px;

    & p{
        display: flex;
        align-items: center;
        font-size: .9rem;
        color: var(--color-dark);
        & span{
            font-size: 1.2rem;
            padding-right: 5px;
        }
    }
    & h5{
        font-size: 1rem;
        color: #333333;
    }

    @media (max-width: 768px) {
        width: 100%;
    }
`;

export const InfoLowerDiv = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;

    @media (max-width: 1024px) {
        flex-direction: column;
        align-items: stretch;
    }
`;

export const TabsDiv = styled.div`
    padding: .2rem;
    border: 1px solid gray;
    border-radius: 10px;

    @media (max-width: 1024px) {
        width: 100%;
    }
`;

export const DateDiv = styled.div`
    width: 15.5rem;

    .mantine-DatePickerInput-input {
        border-radius: 10px;
        background-color: transparent;
        border: 1px solid gray;
        color: var(--color-dark);
        font-size: 0.8rem;
        height: 2.5rem;
        
        &:focus {
            border-color: var(--color-primary);
        }
    }
    
    .mantine-DatePickerInput-section {
        color: var(--color-dark);
    }
    
    .mantine-DatePickerInput-placeholder {
        color: var(--color-gray);
    }

    @media (max-width: 1024px) {
        width: 100%;
    }
`;

// Chart styles %%%%%%%%%%%%%%%%%%%%%%%%5

export const ChartMain = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 60vh;
    overflow: scroll;
    padding-block: 2rem;
    & div{
        display: flex;
        flex-direction: column;
        width: 45%;
        border-radius: 15px;
        & h2{
            padding-left: 2rem;
            font-size: 1.3rem;
        }
        @media (max-width:1200px){
            width: 95%;
            & h2{
                font-size: 1rem;
            }
        }
    }
`;