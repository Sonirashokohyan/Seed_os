// Devices.tsx
import React, { useState } from 'react';
import { Table, Pagination, Button } from '@mantine/core';
import { FaDownLeftAndUpRightToCenter, FaFileExcel } from "react-icons/fa6";
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import { TableConnectionBadge, TableConTentContainer, TableHeaderDiv, TablesDiv, TableTitle } from '../styles';
import { GobackIcon } from '@features/charts/styles';
import { PaginationDiv, TableContainer } from '@features/devices/styles';


interface Sensor {
    id: number;
    date: string;
    airTemperature: string;
    co2Level: string;
    airHumidity: string;
    illumination: string;
    batteryCharge: string;
}

const sensors: Sensor[] = [
    { id: 1, date: "2023-05-15 14:30", airTemperature: "23°C", co2Level: "450 ppm", airHumidity: "65%", illumination: "1200 lux", batteryCharge: "85%" },
    { id: 2, date: "2023-05-15 14:25", airTemperature: "22°C", co2Level: "460 ppm", airHumidity: "67%", illumination: "1150 lux", batteryCharge: "82%" },
    { id: 3, date: "2023-05-15 14:20", airTemperature: "24°C", co2Level: "440 ppm", airHumidity: "63%", illumination: "1250 lux", batteryCharge: "88%" },
];

const TablesSection: React.FC = () => {
    const navigate = useNavigate()
    const [activePage, setPage] = useState(1);
    const { id } = useParams()
    const entityType = window.location.pathname.includes('greenhouses') ? 'greenhouses' : 'fields';

    const rows = sensors.map((sensor) => (
        <Table.Tr key={sensor.id}>
            <Table.Td>{sensor.date}</Table.Td>
            <Table.Td style={{ fontWeight: 500 }}>{sensor.airTemperature}</Table.Td>
            <Table.Td>{sensor.co2Level}</Table.Td>
            <Table.Td>{sensor.airHumidity}</Table.Td>
            <Table.Td>{sensor.illumination}</Table.Td>
            <Table.Td>
                <TableConnectionBadge>
                    {sensor.batteryCharge}
                </TableConnectionBadge>
            </Table.Td>
        </Table.Tr>
    ));

    const handleExcelExport = () => {
        const excelData = sensors.map(sensor => ({
            'Дата': sensor.date,
            'Температура воздуха': sensor.airTemperature,
            'Уровень СО2': sensor.co2Level,
            'Влажность воздуха': sensor.airHumidity,
            'Освещенность': sensor.illumination,
            'Заряд батареи': sensor.batteryCharge
        }));
        // Create worksheet
        const worksheet = XLSX.utils.json_to_sheet(excelData);
        // Create workbook
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sensor Data");
        // Generate file name
        const fileName = `Greenhouse_${id}_Sensor_Data_${new Date().toISOString().slice(0, 10)}.xlsx`;
        // Export the workbook
        XLSX.writeFile(workbook, fileName);
    };

    return (
        <TablesDiv>
            <GobackIcon onClick={() => navigate(`/analysis/${entityType}`)} >
                <FaDownLeftAndUpRightToCenter />
            </GobackIcon>

            <TableConTentContainer>
                <TableHeaderDiv >
                    <TableTitle>Sensor Data for Greenhouse {id}</TableTitle>
                    <Button
                        leftSection={<FaFileExcel size={18} />}
                        onClick={handleExcelExport}
                        variant="filled"
                        color="green.6"
                        radius="md"
                        size="sm"
                    >
                        Export to Excel
                    </Button>

                </TableHeaderDiv>

                <TableContainer>
                    <Table striped highlightOnHover verticalSpacing="sm">
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th>Дата</Table.Th>
                                <Table.Th>Температура воздуха</Table.Th>
                                <Table.Th>Уровень СО2</Table.Th>
                                <Table.Th>Влажность воздуха</Table.Th>
                                <Table.Th>Освещенность</Table.Th>
                                <Table.Th>Заряд батареи</Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>{rows}</Table.Tbody>
                    </Table>
                </TableContainer>
            </TableConTentContainer>

            <PaginationDiv>
                <Pagination value={activePage} onChange={setPage} total={4} />
            </PaginationDiv>
        </TablesDiv>
    );
};

export default TablesSection;