import { Dispatch, SetStateAction } from 'react';

export interface BaseProps {
    sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
    captionsEnabled?: boolean;
    setIsDemoMode?: Dispatch<SetStateAction<boolean>>;
    setOnSkipDemo?: Dispatch<SetStateAction<(() => void) | null>>;
}