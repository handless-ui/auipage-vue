import type { DefineComponent, Component } from 'vue';
import type { AdapterType } from './adapter';
import type { AuiPage } from '@auipage/core';

import type { AuiStore, ChatContentPart, ChatMessage, ThreadListItem } from './store';
import type { ChatContentType } from './ChatContent';
import type { ThreadListType } from './ThreadList';

export type { AuiStore, AuiStoreState, AuiTaskViewStatus, ChatContentPart, ToolCallPart, ChatMessage, ThreadListItem } from './store';
export type { ChatContentType } from './ChatContent';
export type { ThreadListType } from './ThreadList';

export {
    AuiPage,
    ChatContentRuntime,
    ThreadListRuntime,
    ChatTransportAdapter,
    generator,
    MessageHistoryAdapter,
    ThreadListAdapter,
    toModelMessages,
} from '@auipage/core';
export type { AuiEndBy, AuiTaskStatus, TaskEndPayload } from '@auipage/core';

/** render 组件收到的数据 */
export type ToolRenderProps = {
    args: any;
    result?: any;
    status: "pending" | "success" | "error";
    taskId?: string;
    stop?: () => boolean;
    cancel?: () => boolean;
    uiResult?: unknown;
    uiStatus?: "success" | "error";
    call?: (result: unknown) => void;
};

/** core 下发的任务控制句柄 */
export type ToolControl = {
    taskId: string;
    toolCallId: string;
    stop: () => boolean;
    cancel: () => boolean;
};

/** Vue 版工具定义 */
export type VueTool = {
    description: {
        type: "function";
        function: {
            name: string;
            description: string;
            parameters: Record<string, unknown>;
        };
    };
    execute: (args: any, control?: ToolControl) => unknown | Promise<unknown>;
    render?: Component<ToolRenderProps>;
};

export type DefineToolOptions = {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
    execute?: (args: any, control?: ToolControl) => unknown | Promise<unknown>;
    render?: Component<ToolRenderProps>;
};

export declare function defineTool(options: DefineToolOptions): VueTool;

export declare const AuiRuntimeProvider: DefineComponent<{
    adapter: AdapterType;
    tools?: VueTool[];
    stopTimeout?: number;
}>;

export type AuiContextValue = {
    store: AuiStore;
    aui: AuiPage;
};
export type MessageContextValue = {
    message: ChatMessage;
};
export type ThreadListItemContextValue = {
    thread: ThreadListItem;
};

export declare function useAuiContext(): AuiContextValue;
export declare function useMessageContext(): MessageContextValue;
export declare function useThreadListItem(): ThreadListItemContextValue;

export declare const ChatContent: ChatContentType;
export declare const ThreadList: ThreadListType;
