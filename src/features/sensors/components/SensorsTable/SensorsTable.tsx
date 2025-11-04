import React, { useState } from 'react';
import { Table, Checkbox, ActionIcon, Menu, rem, Modal, Center, Button } from '@mantine/core';
import { HiDotsVertical } from "react-icons/hi";
import { useNavigate } from 'react-router-dom';
import { ConnectionBadge2, StyledTable } from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@shared/store/store';
import { TableDataType2 } from '@features/sensors/types';
import { setSelectedSensorId } from '@features/sensors/sensorsSlice';
import SensorSetting from '../SensorSetting/SensorSetting';

interface TableDataProps {
    tableData: TableDataType2[];
    onSensorSelect: (item: TableDataType2 | null) => void;
}

const SensorsTable: React.FC<TableDataProps> = ({ tableData, onSensorSelect }) => {
    const [opened, setOpened] = useState(false);
    const [openedDelete, setOpenedDelete] = useState(false);
    const dispatch = useDispatch();
    const sensorSelectedRowId = useSelector((state: RootState) => state.sensors.selectedSensorId);
    const navigate = useNavigate();

    const handleCheckboxChange = (id: number, isChecked: boolean) => {
        if (isChecked) {
            dispatch(setSelectedSensorId(id));
            const selectedSensor = tableData.find(item => item.id === id) || null;
            onSensorSelect(selectedSensor);
        } else {
            dispatch(setSelectedSensorId(null));
            onSensorSelect(null);
        }
    };

    const handleActionClick = (view: string, id: number) => {
        try {
            navigate(`/analysis/sensors/${view}/${id}`);
        } catch (error) {
            console.error('Navigation failed:', error);
        }
    };

    const handleSensorSettingClick = (id: number) => {
        dispatch(setSelectedSensorId(id)); // Using Redux action instead of local state
        setOpened(true);
    };

    const handleSensorDeviceDelete = (id: number) => {
        dispatch(setSelectedSensorId(id))
        setOpenedDelete(true)
    }

    const rows = tableData.map((element) => (
        <Table.Tr key={element.id}>
            <Table.Td>
                <Checkbox
                    checked={sensorSelectedRowId === element.id}
                    onChange={(event) => handleCheckboxChange(element.id, event.currentTarget.checked)}
                />
            </Table.Td>
            <Table.Td style={{ textAlign: "center" }}>{element.Location}</Table.Td>
            <Table.Td style={{ textAlign: "center" }}>{element.Type}</Table.Td>
            <Table.Td style={{ textAlign: "center" }}>{element.Crop}</Table.Td>
            <Table.Td style={{ textAlign: "center" }}>{element.Update}</Table.Td>
            <Table.Td style={{ textAlign: "center" }}>{element.BatteryLevel}</Table.Td>
            <Table.Td style={{ textAlign: "center" }}>
                <ConnectionBadge2 bgColor={
                    element.SensorStatus === "Normal" ? "var(--color-primary)" :
                        element.SensorStatus === "Turned off" ? "var(--color-dark)" :
                            element.SensorStatus === "Something went wrong" ? "var(--color-error)" :
                                element.SensorStatus === "Attentional" ? "var(--color-orange)" :
                                    "var(--color-primary)"
                }>
                    {element.SensorStatus}
                </ConnectionBadge2>
            </Table.Td>
            <Table.Td style={{ textAlign: "center" }}>
                <Menu withinPortal position="bottom-end" shadow="sm">
                    <Menu.Target>
                        <ActionIcon variant="subtle">
                            <HiDotsVertical style={{ width: rem(16), height: rem(16) }} />
                        </ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
                        <Menu.Item onClick={() => handleActionClick('device-data', element.id)}>Data from Device</Menu.Item>
                        <Menu.Item onClick={() => handleActionClick('notification-setting', element.id)}>Notification Setting</Menu.Item>
                        <Menu.Item onClick={() => handleSensorSettingClick(element.id)}>Sensor Setting</Menu.Item>
                        <Menu.Item onClick={() => handleSensorDeviceDelete(element.id)}>Delete Device</Menu.Item>
                    </Menu.Dropdown>
                </Menu>
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <>
            <StyledTable
                withTableBorder
                withColumnBorders={false}
                striped
                highlightOnHover
            >
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th></Table.Th>
                        <Table.Th style={{ textAlign: "center" }}><p>Placement <br /><span style={{ color: "gray", fontWeight: "400", fontSize: ".8rem" }}>(field-sector)</span></p></Table.Th>
                        <Table.Th style={{ textAlign: "center" }}>Type</Table.Th>
                        <Table.Th style={{ textAlign: "center" }}>Culture</Table.Th>
                        <Table.Th style={{ textAlign: "center" }}>Update</Table.Th>
                        <Table.Th style={{ textAlign: "center" }}>Battery Charge</Table.Th>
                        <Table.Th style={{ textAlign: "center" }}>Sensor Status</Table.Th>
                        <Table.Th style={{ textAlign: "center" }}>Actions</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{rows}</Table.Tbody>
            </StyledTable>

            <Modal
                opened={opened}
                onClose={() => setOpened(false)}
                centered
                withCloseButton={false}
                overlayProps={{ backgroundOpacity: 0.55, blur: 3, }}
                size="50%"
            >
                <SensorSetting sensorId={sensorSelectedRowId} onClose={() => setOpened(false)} />
            </Modal>
            <Modal opened={openedDelete} onClose={() => setOpenedDelete(false)} centered withCloseButton={false} overlayProps={{ backgroundOpacity: 0.55, blur: 3 }} size="15%"  >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.5rem' }}>
                    <h5>Delete device</h5>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                        <Button onClick={() => { setOpenedDelete(false) }} style={{ backgroundColor: 'gray', borderRadius: '10px' }}>Cancel</Button>
                        <Button  style={{ backgroundColor: 'var(--color-dark)', borderRadius: '10px' }}>Delete</Button>
                    </div>

                </div>
            </Modal>
        </>
    );
};

export default SensorsTable;