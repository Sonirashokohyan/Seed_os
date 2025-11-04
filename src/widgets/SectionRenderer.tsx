import React from 'react';
import { Profile } from '@features/sections/Profile';
import { Index as Home } from '@shared/components/Home/Index';

import { Calendar } from '@features/sections/Calendar';
import { Greenhouse } from '@features/sections/Analysis/Greenhouse';
import { Control } from '@features/sections/Control';
import { Support } from '@features/sections/Support';
import { Management } from '@features/sections/Management';
import { Field } from '@features/sections/Analysis/Field';
import { Sensor } from '@features/sections/Analysis/Sensor';

interface SectionRendererProps {
    activeSection: string;
}

const SectionRenderer: React.FC<SectionRendererProps> = ({ activeSection }) => {
    switch (activeSection) {
        case 'home':
            return <Home />;
        case 'calendar':
            return <Calendar />;
        case 'field':
            return <Field />;
        case 'greenhouse':
            return <Greenhouse />;
        case 'sensor':
            return <Sensor />;
        case 'control':
            return <Control />;
        case 'profile':
            return <Profile />;
        case 'support':
            return <Support />;
        case 'management':
            return <Management />;
        default:
            return null;
    }
};

export { SectionRenderer };
