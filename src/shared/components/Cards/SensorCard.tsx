import { Text, Checkbox } from '@mantine/core';
import { StyledFieldCard, FieldImage, FieldText } from '@shared/styles/Card';

interface SensorCardProps {
    name: string;
    type: string;
}

const SensorCard: React.FC<SensorCardProps> = ({ name, type }) => {
    return (
        <StyledFieldCard>
            <FieldImage />
            <FieldText>
                <Text size="sm" w={'auto'}>
                    {name}
                </Text>
                <Text size="xs" c="dimmed">
                    {type}
                </Text>
            </FieldText>
            <Checkbox />
        </StyledFieldCard>
    );
};

export { SensorCard };