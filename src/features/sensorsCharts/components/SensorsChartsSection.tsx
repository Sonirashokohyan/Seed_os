import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaDownLeftAndUpRightToCenter } from "react-icons/fa6";
import BgPic from "@shared/Images/backgroundpng.png"
import { HiMiniCalendarDateRange } from "react-icons/hi2";
import { Tabs } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { useNavigate } from 'react-router-dom';
import { ChartsDiv, DateDiv, GobackIcon, ImageDiv, InfoDiv, InfoLowerDiv, InfoUpper, InfoUpperDiv, TabsDiv, UpperDiv, SensorTableStyle } from '../styles';
import SensorsCharts from './SensorsCharts';
import SensorsTable from './SensorsTable';
import SoilIcon from '@shared/icons/hugeicons_soil-temperature-field.png'
import IlluminationIcon from '@shared/icons/solar-sun.png'
import WifiIcon from '@shared/icons/wifi.png'
import BatteryIcon from '@shared/icons/battery.png'
import PressureIcon from '@shared/icons/pressure.png'
import DropIcon from '@shared/icons/wind.png'
import '@mantine/dates/styles.css';


const SensorsChartsSection: React.FC = () => {
    const [value, setValue] = useState<[Date | null, Date | null]>([null, null]);
    const navigate = useNavigate();
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState<'Charts' | 'Tables'>('Charts');
    const entityType = window.location.pathname.includes('greenhouses') ? 'greenhouses' : 'fields';

    const handleTabChange = (tabValue: string | null) => {
        if (tabValue === 'Charts' || tabValue === 'Tables') {
            setActiveTab(tabValue);
            
        }
    };

    return (
        <ChartsDiv>
            <GobackIcon onClick={() => navigate(`/analysis/sensors`)} >
                <FaDownLeftAndUpRightToCenter />
            </GobackIcon>

            <UpperDiv>
                <ImageDiv>
                    <img src={BgPic} alt="background pic" />
                    <p>GreenHouse #1 sector 1</p>
                </ImageDiv>
                <InfoDiv>
                    <InfoUpper>
                        <InfoUpperDiv>
                            <img src={SoilIcon} alt="soil icon" />
                            <div>
                                <h5>soils</h5>
                                <p>-8.1°C</p>
                            </div>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <img src={SoilIcon} alt="soil icon" />
                            <div>
                                <h5>W soils</h5>
                                <p>42.7%</p>
                            </div>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <img src={IlluminationIcon} alt="illuminations icon" />
                            <div>
                                <h5>Illuminations</h5>
                                <p>1100 lx</p>
                            </div>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <img src={PressureIcon} alt="pressure icon" />
                            <div>
                                <h5>Pressure</h5>
                                <p>753.93</p>
                            </div>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <img src={DropIcon} alt="T°Air icon" />
                            <div>
                                <h5>T° Air</h5>
                                <p>-7.92°C </p>
                            </div>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <img src={DropIcon} alt="W air icon" />
                            <div>
                                <h5>W Air</h5>
                                <p>30.7%</p>
                            </div>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <img src={BatteryIcon} alt="battery icon" />
                            <div>
                                <h5>Battery Charge</h5>
                                <p>76.7%</p>
                            </div>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <img src={WifiIcon} alt="network status icon" />
                            <div>
                                <h5>Network status</h5>
                                <p>85 dBm</p>
                            </div>
                        </InfoUpperDiv>
                        
                    </InfoUpper>
                    <InfoLowerDiv>
                        <TabsDiv>
                            <Tabs 
                                color="rgba(189, 189, 189, 1)" 
                                variant="pills" 
                                radius="md" 
                                value={activeTab}
                                onChange={handleTabChange}
                            >
                                <Tabs.List>
                                    <Tabs.Tab value="Charts">Charts</Tabs.Tab>
                                    <Tabs.Tab value="Tables">Tables</Tabs.Tab>
                                </Tabs.List>
                            </Tabs>
                        </TabsDiv>
                        <TabsDiv>
                            <Tabs color="rgba(189, 189, 189, 1)" variant="pills" radius="md" defaultValue="24-h">
                                <Tabs.List>
                                    <Tabs.Tab value="24-h">24 h</Tabs.Tab>
                                    <Tabs.Tab value="2-days">2 days</Tabs.Tab>
                                    <Tabs.Tab value="7-days">7 days</Tabs.Tab>
                                    <Tabs.Tab value="30-days">30 days</Tabs.Tab>
                                </Tabs.List>
                            </Tabs>
                        </TabsDiv>
                        <DateDiv>
                            <DatePickerInput
                                type="range"
                                value={value}
                                onChange={setValue}
                                placeholder="Pick date range"
                                leftSection={<HiMiniCalendarDateRange size={"1.2rem"} />}
                            />
                        </DateDiv>
                    </InfoLowerDiv>
                </InfoDiv>
            </UpperDiv>

            {activeTab === 'Charts' ? (
                <SensorsCharts />
            ) : (
                <SensorTableStyle>
                    <SensorsTable />
                </SensorTableStyle>
            )}
        </ChartsDiv>
    );
};

export default SensorsChartsSection;