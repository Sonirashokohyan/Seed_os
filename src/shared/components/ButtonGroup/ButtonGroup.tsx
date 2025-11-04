import { selectEntityType } from '@features/entity';
import { Button, Group } from '@mantine/core';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';

interface ButtonGroupProps {
    selectedButton: 'field' | 'greenhouse' | null;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({ selectedButton }) => {
    const dispatch = useDispatch()
    return (
        <ButtonGroupWrapper>
            <Group gap={4} grow>
                <Button
                    variant={selectedButton === 'field' ? 'filled' : 'light'}
                    color="var(--color-background)"
                    onClick={() => dispatch(selectEntityType('field'))}
                    size="xs"
                    px="xs"
                    fz="sm"
                    style={{ color: 'var(--color-dark)' }}
                >
                    Fields
                </Button>
                <Button
                    variant={selectedButton === 'greenhouse' ? 'filled' : 'transparent'}
                    color="var(--color-background)"
                    onClick={() => dispatch(selectEntityType('greenhouse'))}
                    size="xs"
                    px="xs"
                    fz="sm"
                    style={{ color: 'var(--color-dark)' }}
                >
                    Greenhouses
                </Button>
            </Group>
        </ButtonGroupWrapper>
    );
};

const ButtonGroupWrapper = styled.div`
  border: 1px solid var(--color-dark);
  border-radius: 8px;
  padding: 4px;
`;
