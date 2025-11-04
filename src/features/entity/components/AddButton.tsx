import { ButtonComponent } from '@shared/styles/Button';
import { ButtonWrapper } from '../styles';
import { Menu } from '@mantine/core';
import { TbPlus, TbMap, TbMapPin, TbBuilding } from 'react-icons/tb';
import { useDispatch } from 'react-redux';
import { openModal, closeModal } from '@shared/components/Modals/modalSlice'; // Add modal components registry
import { setMode, setStatus } from '@features/map/mapSlice';
import { MenuWrapper } from '../styles';
import { selectEntityType } from '../EntitySlice';

interface AddButtonPropsType {
    type: 'field' | 'greenhouse' | 'sensor';
    position?: 'left' | 'inline'; // New prop to control positioning
}

interface AddButtonPropsType {
    type: 'field' | 'greenhouse' | 'sensor';
    position?: 'left' | 'inline';
}


const AddButton: React.FC<AddButtonPropsType> = ({ type, position = 'inline' }) => {
    const dispatch = useDispatch();

    if (position === 'left') {
        return (
            <MenuWrapper>
                <Menu shadow="md" width={200} position="right-start">
                    <Menu.Target>
                        <ButtonComponent
                            $backgroundColor='var(--color-background)'
                            $textColor='var(--color-dark)'
                        >
                            <TbPlus /> Add
                        </ButtonComponent>
                    </Menu.Target>

                    <Menu.Dropdown>
                        <Menu.Item
                            leftSection={<TbMap size={14} />}
                            onClick={() => {
                                dispatch(selectEntityType('field'));
                                dispatch(setMode('draw'));
                                dispatch(setStatus({
                                    title: 'Draw Field',
                                    message: 'Click on a corner of your field on the map',
                                }));
                            }}
                        >
                            Draw Field
                        </Menu.Item>
                        <Menu.Item
                            leftSection={<TbBuilding size={14} />}
                            onClick={() => {
                                dispatch(selectEntityType('greenhouse'));
                                dispatch(setMode('draw'));
                                dispatch(setStatus({
                                    title: 'Draw Greenhouse',
                                    message: 'Click on a corner of your field on the map',
                                }));
                            }}
                        >
                            Draw Greenhouse
                        </Menu.Item>
                        <Menu.Item
                            leftSection={<TbMapPin size={14} />}
                            onClick={() => {
                                dispatch(openModal({
                                    type: 'coordinates',
                                    props: { onClose: () => dispatch(closeModal()) }
                                }));
                            }
                            }
                        >
                            By Coordinates
                        </Menu.Item>
                    </Menu.Dropdown>
                </Menu>
            </MenuWrapper >
        );
    }

    return (
        <ButtonWrapper
            onClick={() => {
                dispatch(setMode('sensor'));
            }
            }>
            <ButtonComponent $backgroundColor='var(--color-background)' $textColor='var(--color-dark)'>
                <TbPlus /> Add
            </ButtonComponent>
        </ButtonWrapper>
    );
};

export default AddButton