import { EntityCard } from '@shared/components/Cards/EntityCard';
import { SensorCard } from '@shared/components/Cards/SensorCard';
import AddButton from './AddButton';
import { AppShell, Flex, ScrollArea } from '@mantine/core';
import { EntityType, FieldEntity, GreenhouseEntity, SensorEntity } from '../types';
import { useDispatch } from 'react-redux';

interface EntityListProps {
    type: 'field' | 'greenhouse';
    items: (FieldEntity | GreenhouseEntity)[];
    selectedEntity: FieldEntity | GreenhouseEntity | null;
    onItemClick: (item: FieldEntity | GreenhouseEntity) => void;
}

const EntityList: React.FC<EntityListProps> = ({ type, items, selectedEntity, onItemClick }) => {
    const dispatch = useDispatch();

    // Type guard to check if entity is FieldEntity or GreenhouseEntity
    const isPolygonalEntity = (
        entity: FieldEntity | GreenhouseEntity | null
    ): entity is FieldEntity | GreenhouseEntity | null => {
        return entity?.type === 'field' || entity?.type === 'greenhouse';
    };

    return (
        <AppShell>
            <ScrollArea scrollbarSize={4} h={250} pb={20}>
                <Flex direction="column-reverse">
                    {items.map(item => (
                        <Flex
                            onClick={() => onItemClick(item)}
                            key={item.id}
                            mih={58}
                        >
                            <EntityCard
                                name={item.name}
                                type={item.type}
                                details={{
                                    ...(item.type === 'field' && {
                                        culture: (item as FieldEntity).culture,
                                        variety: (item as FieldEntity).variety,
                                        size: (item as FieldEntity).area
                                    }),
                                    ...(item.type === 'greenhouse' && {
                                        temperature: (item as GreenhouseEntity).temperature
                                    })
                                }}
                            />
                        </Flex>
                    ))}
                </Flex>
            </ScrollArea>
            <AddButton type={type} position="left" />
            <ScrollArea scrollbarSize={4} h={250} py={10}>
                <Flex
                    mih={58}
                    gap="md"
                    justify="flex-start"
                    align="flex-start"
                    direction="column"
                    wrap="wrap"
                >
                    {isPolygonalEntity(selectedEntity) &&
                        selectedEntity?.sensors?.map((sensor: SensorEntity) => (
                            <SensorCard
                                key={sensor.id}
                                name={sensor.name}
                                type={sensor.type}
                            />
                        ))}
                </Flex>
            </ScrollArea>
            <AddButton type="sensor" />
        </AppShell>
    );
};

export default EntityList;