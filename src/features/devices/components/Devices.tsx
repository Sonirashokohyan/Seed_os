// Devices.tsx
import React, { useState } from 'react';
import { Table, Pagination, Title } from '@mantine/core';
import { FaDownLeftAndUpRightToCenter } from "react-icons/fa6";
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { GobackIcon } from '@features/charts/styles';
import { ConnectionBadge, ContentContainer, DevicesDiv, PaginationDiv, TableContainer } from '../styles';


interface Sensor {
    id: number;
    individualNumber: string;
    type: string;
    connectionType: string;
    lastUpdate: string;
}


const sensors: Sensor[] = [
    { id: 1, individualNumber: "No. HS23-2", type: 'Temperature', connectionType: '4G is good', lastUpdate: '2023-05-15 14:30' },
    { id: 2, individualNumber: "No. HS24-2", type: 'Humidity', connectionType: '4G is good', lastUpdate: '2023-05-15 14:25' },
    { id: 3, individualNumber: "No. HS25-2", type: 'Humidity', connectionType: '4G is good', lastUpdate: '2023-05-15 14:25' },

];

const DevicesSection: React.FC = () => {
    const navigate = useNavigate()
    const [activePage, setPage] = useState(1);
    const { id } = useParams()
    const entityType = window.location.pathname.includes('greenhouses') ? 'greenhouses' : 'fields';

    const rows = sensors.map((sensor) => (
        <Table.Tr key={sensor.id}>
            <Table.Td style={{ fontWeight: 500 }}>{sensor.individualNumber}</Table.Td>
            <Table.Td>{sensor.type}</Table.Td>
            <Table.Td>
                <ConnectionBadge>
                    {sensor.connectionType}
                </ConnectionBadge>
            </Table.Td>
            <Table.Td>{sensor.lastUpdate}</Table.Td>
        </Table.Tr>
    ));

    return (
        <DevicesDiv>
            <GobackIcon onClick={() => navigate(`/analysis/${entityType}`)} >
                <FaDownLeftAndUpRightToCenter />
            </GobackIcon>


            <ContentContainer>
                <Title>Sensors in the greenhouse {id}</Title>
                <TableContainer>
                    <Table striped highlightOnHover verticalSpacing="sm">
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th>Individual Number</Table.Th>
                                <Table.Th>Type</Table.Th>
                                <Table.Th>Connection</Table.Th>
                                <Table.Th>Last Update</Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>{rows}</Table.Tbody>
                    </Table>
                </TableContainer>
            </ContentContainer>

            <PaginationDiv>
                <Pagination value={activePage} onChange={setPage} total={3} />
            </PaginationDiv>
        </DevicesDiv>
    );
};

export default DevicesSection;