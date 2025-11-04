import React from 'react';
import { Table, Checkbox, ActionIcon, Menu, rem } from '@mantine/core';
import { HiDotsVertical } from "react-icons/hi";
import { TableDataType } from '@shared/types/GreenHouseTypes';
import { useNavigate } from 'react-router-dom';
import { StyledTable } from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@shared/store/store';
import { setSelectedRowId } from '@features/analysis/analysisSlice';
import { EntityType } from '@features/analysis/types';

interface TableDataProps {
    tableData: TableDataType[];
    analysisName: string;
    onRowSelect: (item: TableDataType | null) => void;
    entityType: EntityType;
}

const AnalysisTable: React.FC<TableDataProps> = ({ 
    tableData, 
    analysisName, 
    onRowSelect,
    entityType 
}) => {
    
    const dispatch = useDispatch();
    const selectedRowId = useSelector((state: RootState) => state.analysis.selectedRowId);
    const navigate = useNavigate();

    const handleCheckboxChange = (id: number, isChecked: boolean) => {
        if (isChecked) {
            dispatch(setSelectedRowId(id));
            const selectedItem = tableData.find(item => item.id === id) || null;
            onRowSelect(selectedItem);  // This will trigger the parent to show the table item
        } else {
            dispatch(setSelectedRowId(null));
            onRowSelect(null);  // This will trigger the parent to hide the table item
        }
    };  

    const handleActionClick = (view: string, id: number) => {
        try {
            navigate(`/analysis/${entityType}/${view}/${id}`);
        } catch (error) {
            console.error('Navigation failed:', error);
            // Optionally show user feedback
        }
    };

    const rows = tableData.map((element) => (
        <Table.Tr key={element.id}>
            <Table.Td>
                <Checkbox 
                    checked={selectedRowId === element.id}
                    onChange={(event) => handleCheckboxChange(element.id, event.currentTarget.checked)}
                />
            </Table.Td>
            <Table.Td>{element.placement}</Table.Td>
            <Table.Td>{element.plantingDate}</Table.Td>
            <Table.Td>{element.culture}</Table.Td>
            <Table.Td>{element.variety}</Table.Td>
            <Table.Td>{element.Area}</Table.Td>
            <Table.Td>{element.sensors}</Table.Td>
            <Table.Td>
                <Menu withinPortal position="bottom-end" shadow="sm">
                    <Menu.Target>
                        <ActionIcon variant="subtle">
                            <HiDotsVertical style={{ width: rem(16), height: rem(16) }} />
                        </ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
                        <Menu.Item onClick={() => handleActionClick('charts', element.id)}>Charts</Menu.Item>
                        <Menu.Item onClick={() => handleActionClick('devices', element.id)}>Devices</Menu.Item>
                        <Menu.Item onClick={() => handleActionClick('tables', element.id)}>Tables</Menu.Item>
                    </Menu.Dropdown>
                </Menu>
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <StyledTable
            withTableBorder 
            withColumnBorders={false} 
            striped 
            highlightOnHover
        >
            <Table.Thead>
                <Table.Tr>
                    <Table.Th></Table.Th>
                    <Table.Th>Placement</Table.Th>
                    <Table.Th>Planting date</Table.Th>
                    <Table.Th>Culture</Table.Th>
                    <Table.Th>Variety</Table.Th>
                    <Table.Th>{analysisName} area</Table.Th>
                    <Table.Th>Sensors</Table.Th>
                    <Table.Th>Actions</Table.Th>
                </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
        </StyledTable>
    );
};

export default AnalysisTable;