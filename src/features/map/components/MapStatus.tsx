import { useEffect, useState } from 'react';
import { Paper, Text, Group } from '@mantine/core';
import { StatusContainer } from '../styles';


interface MapStatusProps {
    status: {
        message: string;
        title: string;
    }
}

const MapStatus: React.FC<MapStatusProps> = ({ status }) => {
    const [visible, setVisible] = useState(true);
    useEffect(() => {
        setVisible(true);
        const timer = setTimeout(() => setVisible(false), 2000);
        return () => clearTimeout(timer);
    }, [status.message]);

    return (
        <StatusContainer style={{ opacity: visible ? 1 : 0 }}>
            <Group gap="xs">
                <Text size="sm" fw={600} c={"var(--color-dark)"}>{status.title}</Text>
                <Text size="sm" fw={600} c="var(--color-black)">
                    {status.message.replace(/^\w/, (c) => c.toUpperCase())}
                </Text>
            </Group>
        </StatusContainer>
    );
};

export default MapStatus;
