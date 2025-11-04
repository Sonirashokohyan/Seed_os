import { Text, Checkbox } from '@mantine/core';
import { StyledFieldCard, FieldImage, FieldText } from '@shared/styles/Card';

interface EntityCardProps {
    name: string;
    type: 'field' | 'greenhouse';
    details: {
        culture?: string;
        variety?: string;
        size?: string | number;
        temperature?: string | number;
    };
}

const EntityCard: React.FC<EntityCardProps> = ({ name, type, details }) => {
    const renderDetails = () => {
        if (type === 'field') {
            const size = details.size ?? '—';
            const crop = details.culture ?? '—';
            return `${size} • ${crop}`;
        } else if (type === 'greenhouse') {
            const temperature = details.temperature ?? '—';
            const crop = details.culture ?? '—';
            return `${temperature}°C • ${crop}`;
        }
        return '';
    };

    return (
        <StyledFieldCard>
            <FieldImage />
            <FieldText>
                <Text size="sm" w="auto">
                    {name}
                </Text>
                <Text size="xs" c="dimmed">
                    {renderDetails()}
                </Text>
            </FieldText>
            <Checkbox />
        </StyledFieldCard>
    );
};

export { EntityCard };
