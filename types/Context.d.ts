import type { AuiPage } from '@auipage/core';
import type { AuiStore } from './store';

export interface AuiContextValue {
    store: AuiStore;
    aui: AuiPage;
}

export declare function useAuiContext(): AuiContextValue;
