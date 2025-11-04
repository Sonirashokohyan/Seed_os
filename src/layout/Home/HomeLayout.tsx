import { Group, Modal } from '@mantine/core';
import useLocalStorageState from 'use-local-storage-state';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@shared/store/store';
import { modalComponents, closeModal } from '@shared/components/Modals/modalSlice'; // Add modal components registry
import { LeftSection, RightSectionWrapper } from './styles';
import Map from '@features/map/components/MapFeatureMapbox';
import { EntityFeature, fetchEntities } from '@features/entity';
import { useEffect } from 'react';
const HomeLayout: React.FC = () => {
    const dispatch = useDispatch();
    const { isOpen, currentModalType, modalProps } = useSelector(
        (state: RootState) => state.modal
    );
    const [isOpenPanel, setIsOpenPanel] = useLocalStorageState<boolean>("control_panel", {
        defaultValue: true,
    });
    useEffect(() => {
        dispatch(fetchEntities());
    }, [dispatch]);
    // Get modal configuration from registry
    const { component: ModalComponent } = modalComponents[currentModalType];

    return (
        <Group gap={0} align="flex-start" style={{ position: 'relative' }}>
            <Modal
                opened={isOpen}
                onClose={() => dispatch(closeModal())}
                title={null}
                centered
                closeOnClickOutside={true}
                withCloseButton={false}
                radius={20}
                size="md"
            >
                {ModalComponent && <ModalComponent {...modalProps} />}
            </Modal>


            <LeftSection $isOpen={isOpenPanel}>
                <EntityFeature
                    isOpen={isOpenPanel}
                    setIsOpen={setIsOpenPanel}
                />
            </LeftSection>
            <RightSectionWrapper $isOpen={isOpenPanel}>
                <Map apiKey="pk.eyJ1IjoieXVzb2YwMDkwIiwiYSI6ImNtYWkwbGZxcTAxcjcya3I5MHlhOHRmOTcifQ.X_Ps4FRwe6XXoaanHJXB0g" />
            </RightSectionWrapper>
        </Group>
    );
};

export default HomeLayout;