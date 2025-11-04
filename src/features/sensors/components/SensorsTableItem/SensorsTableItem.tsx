import React from 'react';
import { CiSquareCheck } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaDownLeftAndUpRightToCenter } from "react-icons/fa6";
import { TableItem, Tablespanstyle } from './styles';


interface SelectedSensor {
    id:number;
    name:string;
}


interface SensorsTableItemProps {
    selectedSensor: SelectedSensor | null;
    onClose: () => void;
}



const SensorsTableItem: React.FC<SensorsTableItemProps> = ({ selectedSensor, onClose }) => {

    if (!selectedSensor) return null;
    console.log(selectedSensor)

    const handleDelete = () => {
        console.log(`Deleting sensor item:`, selectedSensor.id);
        onClose();
    };
    return (
        <TableItem>
            <div>
                <span><CiSquareCheck /></span>
                <p>{selectedSensor.name}</p>
            </div>
            <div>
                <span onClick={handleDelete}><RiDeleteBin6Line /></span>
                <p onClick={handleDelete}>delete</p>
                <Tablespanstyle onClick={onClose} style={{ cursor: 'pointer' }}>
                    <FaDownLeftAndUpRightToCenter />
                </Tablespanstyle>
            </div>
        </TableItem>
    );
};

export default SensorsTableItem;








// import React from 'react';
// import { CiSquareCheck } from "react-icons/ci";
// import { RiDeleteBin6Line } from "react-icons/ri";
// import { FaDownLeftAndUpRightToCenter } from "react-icons/fa6";
// import { TableItem, Tablespanstyle } from './styles';
// import { EntityType } from '@features/analysis/types';

// interface SelectedItem {
//     id: string;
//     name: string;
//     type: 'fields' | 'greenhouses';
//   }

// interface SensorsTableItemProps {
//     selectedItem: SelectedItem | null;
//     onClose: () => void;
//     entityType: EntityType;
// }

// const SensorsTableItem: React.FC = () => {

//     if (!selectedItem || selectedItem.type !== entityType) return null;
//     const handleDelete = () => {
//         // Implement entity-specific delete logic
//         console.log(`Deleting ${entityType} item:`, selectedItem.id);
//         onClose();
//     };

//     return (
//         <TableItem>
//             <div>
//                 <span><CiSquareCheck /></span>
//                 <p>{selectedItem.name}</p>
//             </div>
//             <div>
//                 <span onClick={handleDelete}><RiDeleteBin6Line /></span>
//                 <p onClick={handleDelete}>delete</p>
//                 <Tablespanstyle onClick={onClose} style={{ cursor: 'pointer' }}>
//                     <FaDownLeftAndUpRightToCenter />
//                 </Tablespanstyle>
//             </div>
//         </TableItem>
//     );
// };

// export default SensorsTableItem;