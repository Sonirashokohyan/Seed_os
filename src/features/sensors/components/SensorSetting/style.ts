import styled from "styled-components";

export const CloseIconStyle = styled.div`
    position: absolute;
    top: 5px;
    right: 5px;
    cursor: pointer; // Add pointer cursor to indicate it's clickable
    
    & img {
        height: 1.5rem;
        width: 1.5rem;
        transition: transform 0.2s ease; // Optional: Add hover effect
        
        &:hover {
            transform: scale(1.1); // Optional: Slight zoom on hover
        }
    }
`;

export const SensorSettingMainDiv = styled.div`
    position: relative;
    display: flex;
    flex-direction: column; // Changed to column for better layout
    align-items: center;
    justify-content: center;
    padding: 1rem;
    gap: 1rem;
`;
export const SettingLeftDiv = styled.div`
    display: flex;
    flex-direction: column;
    border: 1px solid gray;
    padding: .5rem;
    border-radius: 10px;
    width: 55%;
`;

export const SettingDivs = styled.div`
    display: flex;
    flex-direction: column;
    
`  ;

export const SensorSettingTabsDiv = styled.div`
    padding: 0.5rem;
    border: 1px solid gray;
    border-radius: 10px;
    margin: 1rem 0;
    
    .mantine-Tabs-list {
        justify-content: space-between;
    }
    
    .mantine-Tabs-tab {
        padding: 0.5rem 1rem;
        &[data-active] {
            background-color: rgb(169, 166, 166);
        }
    }
    
    .mantine-Tabs-panel {
        padding: 1rem 0;
    }

    @media (max-width: 1024px) {
        width: 100%;
        
        .mantine-Tabs-list {
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .mantine-Tabs-tab {
            width: 100%;
            text-align: center;
        }
    }
`;

export const SensorSettingBlocks = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .3rem;
    height: 3.5rem;
`;




export const SettingRightDiv = styled.div`
    display: flex;
    flex-direction: column;
    border: 1px solid gray;
    padding: .5rem;
    border-radius: 10px;
    width: 40%;
    & div{
        height: 50%;
        & p{
            font-size: .8rem;
        }
    }
`;

export const SettingMain = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
`;
