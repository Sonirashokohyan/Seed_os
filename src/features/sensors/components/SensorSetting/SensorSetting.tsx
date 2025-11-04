import React, { useState } from 'react';
import CloseIcon from '@shared/icons/close.png';
import { CloseIconStyle, SensorSettingMainDiv, SensorSettingTabsDiv, SensorSettingBlocks, SettingDivs, SettingLeftDiv, SettingRightDiv, SettingMain } from './style';
import { Switch, Tabs } from '@mantine/core';
import Calibration from '../CalibrationSensors/Calibration';

interface SensorSettingProps {
    sensorId: number | null;
    onClose: () => void;
}

const SensorSetting: React.FC<SensorSettingProps> = ({ sensorId, onClose }) => {
    const [activeTab, setActiveTab] = useState<string | null>('30min'); 
    const [activeTab2, setActiveTab2] = useState<string | null>(); 
    const [activeTab3, setActiveTab3] = useState<string | null>();
    const [calibrationActive, setCalibrationActive] = useState<boolean>(false);

    if (!sensorId) {
        return <div>No sensor selected</div>;
    }

    return (
        <SensorSettingMainDiv>
            {!calibrationActive && (
                <CloseIconStyle onClick={onClose}>
                    <img src={CloseIcon} alt="close icon" />
                </CloseIconStyle>
            )}
            
            {calibrationActive ? (
                <Calibration onClose={() => setCalibrationActive(false)} />
            ) : (
                <>
                    <h5>Settings up the seed'OS {sensorId} sensor</h5>
                    <SettingMain>
                        <SettingLeftDiv>
                            <SettingDivs style={{ borderBottom: '1px solid gray', paddingBottom: ".5rem" }}>
                                <p>Transmission interval</p>
                                <SensorSettingBlocks>
                                    <SensorSettingTabsDiv>
                                        <Tabs
                                            color="rgba(189, 189, 189, 1)"
                                            variant="pills"
                                            radius="md"
                                            value={activeTab}
                                            onChange={setActiveTab}
                                        >
                                            <Tabs.List>
                                                <Tabs.Tab value="30min">30 min</Tabs.Tab>
                                                <Tabs.Tab value="1h">1 h</Tabs.Tab>
                                                <Tabs.Tab value="3h">3 h</Tabs.Tab>
                                                <Tabs.Tab value="6h">6 h</Tabs.Tab>
                                            </Tabs.List>
                                        </Tabs>
                                    </SensorSettingTabsDiv>
                                    <Switch defaultChecked color="green" size="md" />
                                </SensorSettingBlocks>
                            </SettingDivs>
                            <SettingDivs style={{ paddingTop: ".5rem" }}>
                                <p>Measurement interval</p>
                                <SensorSettingBlocks>
                                    <SensorSettingTabsDiv>
                                        <Tabs
                                            color="rgba(189, 189, 189, 1)"
                                            variant="pills"
                                            radius="md"
                                            value={activeTab2}
                                            onChange={setActiveTab2}
                                        >
                                            <Tabs.List>
                                                <Tabs.Tab value="30min">30 min</Tabs.Tab>
                                                <Tabs.Tab value="1h">1 h</Tabs.Tab>
                                                <Tabs.Tab value="3h">3 h</Tabs.Tab>
                                                <Tabs.Tab value="6h">6 h</Tabs.Tab>
                                            </Tabs.List>
                                        </Tabs>
                                    </SensorSettingTabsDiv>
                                    <Switch defaultChecked={false} color="green" size="md" />
                                </SensorSettingBlocks>
                            </SettingDivs>
                        </SettingLeftDiv>
                        <SettingRightDiv>
                            <div onClick={() => setCalibrationActive(true)} style={{ borderBottom: '1px solid gray', cursor: 'pointer' }}>
                                <h5>Calibration</h5>
                                <p>Last check date: 07.03.2025</p>
                            </div>
                            <div style={{ paddingTop: ".5rem" }}>
                                <h5>Checking the sensor</h5>
                                <p>Last check date: 01.02.2025</p>
                            </div>
                        </SettingRightDiv>
                    </SettingMain>
                    <SettingMain>
                        <SettingLeftDiv>
                            <SettingDivs>
                                <p>Connection Method</p>
                                <SensorSettingBlocks>
                                    <SensorSettingTabsDiv>
                                        <Tabs
                                            color="rgba(189, 189, 189, 1)"
                                            variant="pills"
                                            radius="md"
                                            value={activeTab3}
                                            onChange={setActiveTab3}
                                        >
                                            <Tabs.List>
                                                <Tabs.Tab value="30min">NB-IoT</Tabs.Tab>
                                                <Tabs.Tab value="1h">Wi-Fi</Tabs.Tab>
                                            </Tabs.List>
                                        </Tabs>
                                    </SensorSettingTabsDiv>
                                    <Switch defaultChecked={false} color="green" size="md" />
                                </SensorSettingBlocks>
                            </SettingDivs>
                        </SettingLeftDiv>
                        <SettingRightDiv>
                            <div>
                                <h5>Last update</h5>
                                <p>Last update installed on March 6, 2025 at 07:15pm</p>
                            </div>
                        </SettingRightDiv>
                    </SettingMain>
                </>
            )}
        </SensorSettingMainDiv>
    );
};

export default SensorSetting;