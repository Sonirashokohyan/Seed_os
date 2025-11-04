// src/theme.ts
import { createTheme } from '@mantine/core';

export const theme = createTheme({
    primaryColor: 'my-primary',
    colors: {
        'my-primary': [
            'var(--color-primary)', // 0 - lightest shade
            'var(--color-primary)', // 1
            'var(--color-primary)', // 2
            'var(--color-primary)', // 3
            'var(--color-primary)', // 4 - main shade (used as primary)
            'var(--color-primary)', // 5
            'var(--color-primary)', // 6
            'var(--color-primary)', // 7
            'var(--color-primary)', // 8
            'var(--color-primary)', // 9 - darkest shade
        ],
    },
});