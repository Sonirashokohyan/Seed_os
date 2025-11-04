import { TextInput, Text } from '@mantine/core';
import { ButtonComponent } from '@shared/styles/Button';

interface EntityInfoModalProps {
    onClose: () => void;
}

const EntityInfoModal: React.FC<EntityInfoModalProps> = ({
    onClose,
}) => {
    return (
        <div>
            <TextInput
                placeholder={'Enter your Green House'}
                mb="md"
            />
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <ButtonComponent
                    $backgroundColor='var(--color-background)'
                    $textColor='var(--color-dark)'
                    onClick={onClose}
                >
                    Cancel
                </ButtonComponent>
                <ButtonComponent
                    $backgroundColor='var(--color-dark)'
                    $textColor='var(--color-background)'
                >
                    Save
                </ButtonComponent>
            </div>
        </div>
    );
};

export { EntityInfoModal }