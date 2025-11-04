import { useState } from 'react';
import { Text } from '@mantine/core';
import { TbSearch, TbChevronLeft, TbChevronRight } from 'react-icons/tb';
import { AiOutlineEdit } from 'react-icons/ai';
import { ButtonGroup } from '@shared/components/ButtonGroup/ButtonGroup';
import EntityList from './EntityList';
import { EntityType, Point, FieldEntity, GreenhouseEntity } from '../types';
import { SeasonForm } from '@shared/components/Modals/SeasonForm';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@shared/store/store';
import { openModal, closeModal } from '@shared/components/Modals/modalSlice';
import { setMapCenter } from '@features/map/mapSlice';
import { CloseButton, SearchInput, SeasonTextContainer } from '../styles';
import { selectEntity } from '../EntitySlice';

interface LeftSectionProps {
    setIsOpen: (isOpen: boolean) => void;
    isOpen: boolean;
}

const EntityFeature: React.FC<LeftSectionProps> = ({ setIsOpen, isOpen }) => {
    const dispatch = useDispatch();
    const selectedButton = useSelector(
        (state: RootState) => state.entity.selectedEntityType
    ) as 'field' | 'greenhouse' | null;
    const selectedEntity = useSelector((state: RootState) => state.entity.selectedEntity) as FieldEntity | GreenhouseEntity | null;
    const entities = useSelector((state: RootState) => state.entity.entities) as EntityType[];

    const [seasonName, setSeasonName] = useState('Spring 2025');

    // Filter entities to include only FieldEntity and GreenhouseEntity
    const filteredEntities = entities.filter(
        (entity): entity is FieldEntity | GreenhouseEntity =>
            entity.type === 'field' || entity.type === 'greenhouse'
    ).filter(
        entity => (selectedButton ? entity.type === selectedButton : true)
    );

    const handleSelectedEntity = (item: FieldEntity | GreenhouseEntity) => {
        dispatch(selectEntity(item));

        // Calculate map center for FieldEntity or GreenhouseEntity
        const lats = item.coordinates.map(coord => coord[1]); // lat is second element
        const lngs = item.coordinates.map(coord => coord[0]); // lng is first element
        const center: Point = {
            lat: (Math.max(...lats) + Math.min(...lats)) / 2,
            lng: (Math.max(...lngs) + Math.min(...lngs)) / 2
        };

        dispatch(setMapCenter(center));
    };

    return (
        <>
            <CloseButton onClick={() => setIsOpen(!isOpen)} $isOpen={isOpen}>
                {isOpen ? <TbChevronLeft /> : <TbChevronRight />}
            </CloseButton>

            <SeasonTextContainer
                onClick={() => {
                    dispatch(
                        openModal({
                            type: 'season',
                            props: { onClose: () => dispatch(closeModal()) }
                        })
                    );
                }}
            >
                <Text size="xl" w="auto" p={0}>
                    {seasonName}
                </Text>
                <AiOutlineEdit size={22} style={{ marginLeft: '10px', cursor: 'pointer' }} />
            </SeasonTextContainer>

            <SearchInput
                placeholder="Search..."
                rightSection={<TbSearch size={18} color="var(--color-dark)" />}
            />

            <ButtonGroup selectedButton={selectedButton} />

            <EntityList
                type={selectedButton || 'field'}
                items={filteredEntities}
                onItemClick={handleSelectedEntity}
                selectedEntity={selectedEntity}
            />
        </>
    );
};

export default EntityFeature;