import React from 'react';
import * as XLSX from 'xlsx';
import { Table, Button, Group, Title } from '@mantine/core';
import { FaFileExcel } from "react-icons/fa6";
import styled from 'styled-components';

// Styled components
const TableContainer = styled.div`
  padding: 20px;
`;

const StyledTable = styled(Table)`
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  overflow: hidden;
  background-color: white;

  thead {
    tr {
      th {
        text-align: center;
        padding: 12px;
        border-bottom: 2px solid #e0e0e0;
        border-right: 1px solid #e0e0e0;
        background-color: white;
        font-weight: 600;
        color: #333;

        &:last-child {
          border-right: none;
        }
      }
    }
  }

  tbody {
    tr {
      td {
        text-align: center;
        padding: 12px;
        border-bottom: 1px solid #e0e0e0;
        border-right: 1px solid #e0e0e0;
        background-color: white;
        color: #555;

        &:last-child {
          border-right: none;
        }
      }

      &:last-child {
        td {
          border-bottom: none;
        }
      }

      &:hover {
        background-color: #f8f9fa;
      }
    }
  }
`;

const SensorsTable = () => {

    const handleExcelExport = () => {
        const excelData = sensorData.map(sensor => ({
          'Date': sensor.date,
          'Air Temperature': sensor.airTemp,
          'Soil Temperature': sensor.soilTemp,
          'Soil Moisture': sensor.soilMoisture,
          'Air Humidity': sensor.airHumidity,
          'Illumination': sensor.illumination,
          'Battery Charge': sensor.battery
        }));
      
        const worksheet = XLSX.utils.json_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sensor Data");
      
        const fileName = `Sensor_Data_${new Date().toISOString().slice(0, 10)}.xlsx`;
        XLSX.writeFile(workbook, fileName);
      };
      
    // Sample data - in a real app, this would come from props or API
    const sensorData = [
        {
            date: '2023-05-01 10:00',
            airTemp: '24.5°C',
            soilTemp: '18.2°C',
            soilMoisture: '45%',
            airHumidity: '60%',
            illumination: '1200 lux',
            battery: '85%'
        },
        {
            date: '2023-05-01 12:00',
            airTemp: '26.1°C',
            soilTemp: '19.0°C',
            soilMoisture: '43%',
            airHumidity: '58%',
            illumination: '1500 lux',
            battery: '83%'
        },
        {
            date: '2023-05-01 14:00',
            airTemp: '27.8°C',
            soilTemp: '20.5°C',
            soilMoisture: '40%',
            airHumidity: '55%',
            illumination: '1800 lux',
            battery: '80%'
        },
    ];

    return (
        <TableContainer>
            <Group justify="space-between" mb="md">
                <Title order={3}>Table of reading</Title>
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

            </Group>

            <StyledTable
                highlightOnHover
                horizontalSpacing="md"
                verticalSpacing="sm"
            >
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Air Temperature</th>
                        <th>Soil Temperature</th>
                        <th>Soil Moisture</th>
                        <th>Air Humidity</th>
                        <th>Illumination</th>
                        <th>Battery Charge</th>
                    </tr>
                </thead>
                <tbody>
                    {sensorData.map((row, index) => (
                        <tr key={index}>
                            <td>{row.date}</td>
                            <td>{row.airTemp}</td>
                            <td>{row.soilTemp}</td>
                            <td>{row.soilMoisture}</td>
                            <td>{row.airHumidity}</td>
                            <td>{row.illumination}</td>
                            <td>{row.battery}</td>
                        </tr>
                    ))}
                </tbody>
            </StyledTable>
        </TableContainer>
    );
};

export default SensorsTable;