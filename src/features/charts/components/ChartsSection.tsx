import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaDownLeftAndUpRightToCenter } from "react-icons/fa6";
import BgPic from "@shared/Images/backgroundpng.png"
import { HiMiniCalendarDateRange } from "react-icons/hi2";
import { Tabs } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';

import Charts from './Charts';
import { useNavigate } from 'react-router-dom';
import { ChartsDiv , DateDiv, GobackIcon, ImageDiv, InfoDiv, InfoLowerDiv, InfoUpper, InfoUpperDiv, TabsDiv, UpperDiv} from '../styles';

const ChartsSection: React.FC = () => {
    const [value, setValue] = useState<[Date | null, Date | null]>([null, null]);
    const navigate = useNavigate()
    const { id } = useParams()
    const entityType = window.location.pathname.includes('greenhouses') ? 'greenhouses' : 'fields';

    return (
        <ChartsDiv>
            <GobackIcon onClick={() => navigate(`/analysis/${entityType}`)} >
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
                            <h5>Cucumber {id}</h5>
                            <p>variety: olezha</p>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <p><span><HiMiniCalendarDateRange /></span>Sowing Date</p>
                            <h5>24 Sep 2024</h5>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <p><span><HiMiniCalendarDateRange /></span>Last Watering</p>
                            <h5>30 Dec 2024</h5>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <p><span><HiMiniCalendarDateRange /></span>Last Fertilization</p>
                            <h5>5 Jan 2025</h5>
                        </InfoUpperDiv>
                        <InfoUpperDiv>
                            <p>Square</p>
                            <h5>9 Hectares</h5>
                        </InfoUpperDiv>
                    </InfoUpper>
                    <InfoLowerDiv>
                        <TabsDiv>
                            <Tabs color="rgba(189, 189, 189, 1)" variant="pills" radius="md" defaultValue="Charts">
                                <Tabs.List>
                                    <Tabs.Tab value="Charts">Charts</Tabs.Tab>
                                    <Tabs.Tab value="Devices"
                                        onClick={() => {
                                            if (!id) return;
                                            navigate(`/analysis/${entityType}/devices/${id}`)
                                        }}
                                    >Devices</Tabs.Tab>
                                    <Tabs.Tab value="Tables"
                                        onClick={() => {
                                            if (!id) return;
                                            navigate(`/analysis/${entityType}/tables/${id}`)
                                        }}
                                    >Tables</Tabs.Tab>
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
            <Charts />
        </ChartsDiv>
    );
};

export default ChartsSection;