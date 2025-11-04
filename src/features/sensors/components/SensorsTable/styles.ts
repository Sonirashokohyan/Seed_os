import styled from "styled-components";
import { Table, rem } from '@mantine/core';
import { breakpoints } from "@features/analysis/styles";

export const StyledTable = styled(Table)`
    border-radius: ${rem(20)};
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    margin: ${rem(20)} 0;
    width: 100%;
    overflow-x: auto;

    thead {
        background-color: #f8f9fa;
    }

    tr {
        padding: ${rem(8)} ${rem(12)};
        transition: background-color 0.2s ease;
    }

    td, th {
        padding: ${rem(12)} ${rem(16)};
    }

    @media (max-width: ${breakpoints.tablet}) {
        margin: ${rem(10)} 0;
        border-radius: ${rem(15)};

        td, th {
            padding: ${rem(8)} ${rem(10)};
            font-size: 0.9rem;
        }
    }
`;

export const ConnectionBadge2 = styled.div<{bgColor?:string}>`
    padding: .8rem .2rem;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: auto;
    font-size: .8rem;
    font-weight: 500;
    background-color: ${({ bgColor }) => bgColor || "var(--color-primary)"};
`;

