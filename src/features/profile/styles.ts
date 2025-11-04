import styled from "styled-components";
export const ProfileMainDivStyle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100%;
`;


const ProfileContainerStyle = styled.div`
    width: 70%;
    background-color: #fff;
    border-radius: 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    padding: 1.5rem;
    margin: 0 auto;
    position: relative;
    
    & h2 {
        color: #333;
        padding-left: 1.2rem;
        font-size: 1.5rem;
    }
`;

const ProfileInlineStyle = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-grow: 1;
    width: 100%;
    
    & h5 {
        margin: 0;
        color: #484848;
        font-size: 0.9rem;
        font-weight: 600;
    }
    
    & div {
        display: flex;
        flex-direction: column;
        
        & p {
            margin: 0;
            color: #666;
            font-size: 0.8rem;
        }
    }
    
    & span {
        color: #999;
        cursor: pointer;
        transition: color 0.2s;
        
        &:hover {
            color: #555;
        }
    }
`;

const ProfilecompoStyle = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
    height: 5rem;
    padding: 0 1rem;
    border-radius: 8px;
    transition: background-color 0.2s ease;
    cursor: pointer;
    position: relative;
    
    &:not(:last-child)::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 1px;
        background-color: #111010;
        margin-inline: 7px;
    }
    
    &:hover {
        background-color: #f5f5f5;
    }
    
    & img {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        object-fit: cover;
    }
    
    & > span:first-child {
        font-size: 1.5rem;
        color: #555;
        min-width: 50px;
        text-align: center;
    }
`;

const ProfileLeftSecStyle = styled.div`
    display: flex;
    flex-direction: column;
    width: 50%;
    padding: 0.5rem;
    border-right: 1px solid #eee;
`;

const ProfileRightSecStyle = styled.div`
    display: flex;
    flex-direction: column;
    width: 50%;
    padding: 0.5rem;
`;

const ProfileSecStyles = styled.div`
    display: flex;
    align-items: flex-start;
    width: 100%;
`;

const AbsoluteIcon = styled.div`
    position: absolute;
    top: 20px;
    right: 20px;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background-color: transparent;
    transition: all 0.3s ease;
    cursor: pointer;
    
    &:hover {
        background-color: #f0f0f0;
        transform: scale(1.1);
        
        & > svg {
            color: #555;
        }
    }
    
    & > svg {
        color: #999;
        font-size: 1.1rem;
        transition: all 0.3s ease;
    }
`;


export { AbsoluteIcon,ProfileSecStyles,ProfileRightSecStyle ,ProfileLeftSecStyle , ProfilecompoStyle ,ProfileInlineStyle , ProfileContainerStyle}