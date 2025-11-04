// import styled from "styled-components";
// import { Table, rem } from '@mantine/core';
// import backgroundImage from "@shared/Images/backgroundpng.png";

// // Breakpoints
// const breakpoints = {
//   desktop: '1200px',
//   laptop: '1100px',
//   tablet: '768px',
//   mobile: '480px'
// };

// // ######### greenhouses 
// export const GreenHouse = styled.div`
//     position: relative;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     padding: 1rem;
//     background-image:url(${backgroundImage});
//     background-size: cover;
//     background-position: center;
//     min-height: 100vh;

//     @media (max-width: ${breakpoints.tablet}) {
//         padding: 0.5rem;
//     }
// `;

// export const DivCardStyle = styled.div`
//     display: flex;
//     align-items: center;
//     justify-content: space-around;
//     gap: 0.75rem;
//     width: 100%;
//     overflow-x: auto;
//     scroll-snap-type: x mandatory;
//     scrollbar-width: none;
//     padding-bottom: 0.5rem;

//     &::-webkit-scrollbar {
//         display: none;
//     }

//     @media (max-width: ${breakpoints.tablet}) {
//         gap: 0.5rem;
//     }
// `;

// export const PaginationDiv = styled.div`
//     display: flex;
//     justify-content: center;
//     width: 40%;
//     align-self: end;

//     @media (max-width: ${breakpoints.tablet}) {
//         width: 100%;
//     }
// `;

// export const AnalysisGreenStyle = styled.div`
//     display: flex;
//     flex-direction: column;
//     border-radius: 20px;
//     padding:2rem 1rem;
//     background-color: #fff;
//     min-height: 95vh;
//     width: 100%;

//     @media (max-width: ${breakpoints.tablet}) {
//         width: 100%;
//         padding: 0.5rem;
//         border-radius: 15px;
//     }
// `;

// // ############### analysis card - Now stays in single row
// export const AnaCArdDiv = styled.div<{ bgColor?: string }>`
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//     border-radius: 20px;
//     height: 5.5rem;
//     flex: 0 0 auto;
//     border: none;
//     background-color: ${({ bgColor }) => bgColor || 'var(--color-primary)'};
//     scroll-snap-align: start;
//     transition: all 0.3s ease;
//     width: 20%;

//     @media (min-width: ${breakpoints.desktop}) {
//         height: 6rem;
//         min-width: 220px;
//     }

//     /* Laptop */
//     @media (max-width: ${breakpoints.desktop}) and (min-width: ${breakpoints.laptop}) {
//         height: 5.5rem;
//         min-width: 150px;
//     }

//     /* Tablet */
//     @media (max-width: ${breakpoints.laptop}) and (min-width: ${breakpoints.tablet}) {
//         height: 5rem;
//         min-width: 120px;
//     }

//     /* Large Mobile */
//     @media (max-width: ${breakpoints.tablet}) and (min-width: ${breakpoints.mobile}) {
//         height: 4.5rem;
//         min-width: 100px;
//     }

//     /* Small Mobile */
//     @media (max-width: ${breakpoints.mobile}) {
//         height: 4rem;
//         min-width: 80px;
//     }
// `;

// export const AnaDiv = styled.div`
//     display: flex;
//     flex-direction: column;
//     justify-content: center;
//     padding: 0 0.75rem;
//     width: 50%;
//     height: 100%;
//     color: var(--color-background);

//     & h5 {
//         font-weight: 500;
//         font-size: 0.75rem;
//         margin-bottom: 0.25rem;
//     }

//     & p {
//         font-size: 0.85rem;
//         margin-top: 0.1rem;
//     }

//     & span {
//         font-size: 1.1rem;
//         font-weight: 500;
//     }

//     @media (max-width: ${breakpoints.laptop}) {
//         padding: 0 0.5rem;
        
//         & h5 {
//             font-size: 0.6rem;
//         }
        
//         & p {
//             font-size: 0.8rem;
//         }
        
//         & span {
//             font-size: 1rem;
//         }
//     }
// `;

// export const AnaDiv2 = styled.div`
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     padding: 0 0.5rem;
//     width: 50%;
//     height: 100%;

//     & img {
//         height: 80%;
//         object-fit: contain;
//     }

//     @media (max-width: ${breakpoints.laptop}) {
//         & img {
//             max-height: 60px;
//         }
//     }
// `;

// /* Rest of your styles (Table, TableItem etc.) remain the same */
// export const StyledTable = styled(Table)`
//     border-radius: ${rem(20)};
//     overflow: hidden;
//     box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
//     margin: ${rem(20)} 0;
//     width: 100%;
//     overflow-x: auto;

//     thead {
//         background-color: #f8f9fa;
//     }

//     tr {
//         padding: ${rem(8)} ${rem(12)};
//         transition: background-color 0.2s ease;
//     }

//     td, th {
//         padding: ${rem(12)} ${rem(16)};
//     }

//     @media (max-width: ${breakpoints.tablet}) {
//         margin: ${rem(10)} 0;
//         border-radius: ${rem(15)};

//         td, th {
//             padding: ${rem(8)} ${rem(10)};
//             font-size: 0.9rem;
//         }
//     }
// `;

// // ############## analysis table item 
// export const TableItem = styled.div`
//     position: absolute;
//     top: 0;
//     left: 0;
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//     width: 100%;
//     background-color: var(--color-dark);
//     color: var(--color-background);
//     padding: 0.8rem;
//     border-bottom-left-radius: 30px;
//     border-bottom-right-radius: 30px;
//     z-index: 10;

//     & div {
//         display: flex;
//         align-items: center;
        
//         & p {
//             display: flex;
//             align-items: center;
//             padding-bottom: 6px;
//             padding-right: 2rem;
//             padding-left: 0.5rem;
//             font-size: 0.9rem;
//         }
        
//         & span {
//             font-size: 1.2rem;
//         }
//     }

//     @media (max-width: ${breakpoints.tablet}) {
//         padding: 0.5rem;
//         border-bottom-left-radius: 20px;
//         border-bottom-right-radius: 20px;

//         & div p {
//             padding-right: 1rem;
//             font-size: 0.8rem;
//         }
//     }
// `;

// export const Tablespanstyle = styled.span`
//     font-size: 1rem !important;
//     padding-right: 5px;

//     @media (max-width: ${breakpoints.tablet}) {
//         font-size: 0.9rem !important;
//     }
// `;



// import styled from "styled-components";

// const ChartsDiv = styled.div`
//     position: relative;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     min-height: 95vh;
//     width: 100%;
//     border-radius: 20px;
//     background-color: var(--color-background);
//     padding: 1rem;

//     @media (max-width: 1200px) {
//         padding: 0.5rem;
//     }
// `;


// const GobackIcon = styled.span`
//     position: absolute;
//     top: 10px;
//     right: 15px;
//     color: var(--color-light-gray);
//     cursor: pointer;
//     &:hover{
//         cursor: pointer;
//         color: var(--color-black);
//     }

//     @media (max-width: 768px) {
//         top: 5px;
//         right: 10px;
//     }
// `;

// const UpperDiv = styled.div`
//     display: flex;
//     align-items: flex-start;
//     border-bottom: 2px solid gray;
//     padding-bottom: 1rem;
//     width: 95%;
//     gap: 1rem;
//     /* flex-wrap: wrap; */

//     @media (max-width: 1024px) {
//         flex-direction: column;
//         align-items: center;
//     }
// `;

// const ImageDiv = styled.div`
//     display: flex;
//     flex-direction: column;
//     height: 8rem;   
//     min-width: 12rem;
//     border:1px solid gray;
//     border-radius: 20px;
//     overflow: hidden;
//     text-align: center;
//     & img{
//         height: 75%;
//         width: 100%;
//         object-fit: cover;
//     }

//     @media (max-width: 768px) {
//         height: 6rem;
//         min-width: 10rem;
//     }
// `;

// const InfoDiv = styled.div`
//     display: flex;
//     flex-direction: column;
//     flex-grow: 1;
//     gap: .5rem;
//     width: 100%;

//     @media (max-width: 1024px) {
//         width: 100%;
//     }
// `;

// const InfoUpper = styled.div`
//     display: flex;
//     justify-content: space-between;
//     border: 1px solid gray;
//     border-radius: 10px;
//     padding: 1rem .5rem;
//     flex-wrap: wrap;
//     gap: 0.5rem;

//     @media (max-width: 1200px) {
//         justify-content: space-around;
//     }

//     @media (max-width: 768px) {
//         flex-direction: column;
//         align-items: center;
//         gap: 1rem;
//     }
// `;

// const InfoUpperDiv = styled.div`
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     min-width: 120px;

//     & p{
//         display: flex;
//         align-items: center;
//         font-size: .9rem;
//         color: var(--color-dark);
//         & span{
//             font-size: 1.2rem;
//             padding-right: 5px;
//         }
//     }
//     & h5{
//         font-size: 1rem;
//         color: #333333;
//     }

//     @media (max-width: 768px) {
//         width: 100%;
//     }
// `;

// const InfoLowerDiv = styled.div`
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//     flex-wrap: wrap;
//     gap: 1rem;

//     @media (max-width: 1024px) {
//         flex-direction: column;
//         align-items: stretch;
//     }
// `;

// const TabsDiv = styled.div`
//     padding: .2rem;
//     border: 1px solid gray;
//     border-radius: 10px;

//     @media (max-width: 1024px) {
//         width: 100%;
//     }
// `;

// const DateDiv = styled.div`
//     width: 15.5rem;

//     .mantine-DatePickerInput-input {
//         border-radius: 10px;
//         background-color: transparent;
//         border: 1px solid gray;
//         color: var(--color-dark);
//         font-size: 0.8rem;
//         height: 2.5rem;
        
//         &:focus {
//             border-color: var(--color-primary);
//         }
//     }
    
//     .mantine-DatePickerInput-section {
//         color: var(--color-dark);
//     }
    
//     .mantine-DatePickerInput-placeholder {
//         color: var(--color-gray);
//     }

//     @media (max-width: 1024px) {
//         width: 100%;
//     }
// `;

// // Chart styles %%%%%%%%%%%%%%%%%%%%%%%%5

// const ChartMain = styled.div`
//     display: flex;
//     flex-wrap: wrap;
//     align-items: center;
//     justify-content: space-between;
//     width: 100%;
//     height: 60vh;
//     overflow: scroll;
//     padding-block: 2rem;
//     & div{
//         display: flex;
//         flex-direction: column;
//         width: 45%;
//         border-radius: 15px;
//         & h2{
//             padding-left: 2rem;
//             font-size: 1.3rem;
//         }
//         @media (max-width:1200px){
//             width: 95%;
//             & h2{
//                 font-size: 1rem;
//             }
//         }
//     }
// `;

// // #######################3 devices styles 

// const DevicesDiv = styled.div`
//     position: relative;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     min-height: 95vh;
//     width: 100%;
//     border-radius: 20px;
//     background-color: var(--color-background);
//     padding: 2rem;
//     gap: 1.5rem;

//     @media (max-width: 1200px) {
//         padding: 1rem;
//     }
// `;

// const ContentContainer = styled.div`
//     width: 100%;
//     max-width: 1200px;
//     border: 1px solid #e0e0e0;
//     border-radius: 12px;
//     padding: 2rem;
//     background-color: white;
//     margin-block: 1rem 3rem;
//     display: flex;
//     flex-direction: column;

//     @media (max-width: 768px) {
//         padding: 1rem;
//     }
// `;

// const TableContainer = styled.div`
//     width: 100%;
//     flex-grow: 1;
// `;

// const Title = styled.h3`
//     color: #2c3e50;
//     font-size: 1.5rem;
//     margin-bottom: .5rem;
//     font-weight: 600;
//     border-bottom: 1px solid #eee;
//     padding-bottom: 1rem;
// `;

// const ConnectionBadge = styled.span`
//     display: inline-block;
//     padding: 0.25rem 0.75rem;
//     border-radius: 16px;
//     font-size: 0.75rem;
//     font-weight: 600;
//     background-color: #e5f7ed;
//     color: #10b981;
// `;

// const PaginationDiv = styled.div`
//     position: absolute;
//     bottom: 40px;
//     right: 45px;
// `;

// // $$$$$$$$$$$$$$$$ Tables section 

// const TablesDiv = styled.div`
//     position: relative;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     min-height: 95vh;
//     width: 100%;
//     border-radius: 20px;
//     background-color: var(--color-background);
//     padding: 2rem;
//     gap: 1.5rem;

//     @media (max-width: 1200px) {
//         padding: 1rem;
//     }
// `;

// const TableConTentContainer = styled.div`
//     width: 100%;
//     max-width: 1200px;
//     border: 1px solid #e0e0e0;
//     border-radius: 12px;
//     padding: 2rem;
//     background-color: white;
//     margin-block: 1rem 3rem;
//     display: flex;
//     flex-direction: column;

//     @media (max-width: 768px) {
//         padding: 1rem;
//     }
// `;
// const TableHeaderDiv = styled.div`
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     margin-bottom: 1rem;
//     width: 100%;

// `;

// const TableTitle = styled.h3`
//     color: #2c3e50;
//     font-size: 1.5rem;
//     margin-bottom: .5rem;
//     font-weight: 600;
//     border-bottom: 1px solid #eee;
//     padding-bottom: 1rem;
// `;

// const TableConnectionBadge = styled.span`
//     display: inline-block;
//     padding: 0.25rem 0.75rem;
//     border-radius: 16px;
//     font-size: 0.75rem;
//     font-weight: 600;
//     background-color: #e5f7ed;
//     color: #10b981;
// `;


// export { DateDiv, TabsDiv, InfoLowerDiv, InfoUpperDiv, InfoUpper, InfoDiv, ImageDiv, UpperDiv, GobackIcon, ChartsDiv, ChartMain }
// export { PaginationDiv, ConnectionBadge, Title, TableContainer, ContentContainer, DevicesDiv, TableConTentContainer, TableConnectionBadge, TableTitle, TablesDiv , TableHeaderDiv}


export const breakpoints = {
    desktop: '1200px',
    laptop: '1100px',
    tablet: '768px',
    mobile: '480px'
  };