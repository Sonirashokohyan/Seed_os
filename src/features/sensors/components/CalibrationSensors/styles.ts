import styled from "styled-components";

export const CalibrationMAin = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    gap: 2rem;
    & div{
        display: flex;
        justify-content: center;
    }
`;

export const CalibrationImageDiv = styled.div`
    display: flex;
    flex-direction: column;
    width: 80%;
    gap: 1rem;
    & img{
        width: 100%;
    }
    & p{
        font-size: .8rem;
        display: flex;
        flex-direction: column;
        align-self: flex-start;
    }
`;