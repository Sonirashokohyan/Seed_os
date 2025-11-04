import { ButtonComponent } from '@shared/styles/Button';
import { ButtonDiv, SeasonDiv } from '@shared/styles/Modals';
import { Input } from '@mantine/core';



interface SeasonFormProps {
  seasonName: string;
  onClose: () => void;
}

const SeasonForm: React.FC<SeasonFormProps> = ({
  seasonName,
  onClose,
}) => {


  return (
    <SeasonDiv>
      <h3>Season Name</h3>
      <p>Name</p>
      <Input placeholder='Season Name' />
      
      
      
      <ButtonDiv>
        <ButtonComponent 
          $backgroundColor='var(--color-third)' 
          $height='3rem' 
          $borderRadius='20px' 
          $textColor='var(--color-black)'
          $width='48%' 
          onClick={onClose}
        >
          Cancel
        </ButtonComponent>
        <ButtonComponent 
          $backgroundColor='var(--color-dark)' 
          $height='3rem' 
          $borderRadius='20px' 
          $textColor='var(--color-background)'
          $width='48%'
        >
          Save
        </ButtonComponent>
      </ButtonDiv>
    </SeasonDiv>
  );
};

export { SeasonForm };