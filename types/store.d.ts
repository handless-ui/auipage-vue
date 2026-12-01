import type { Component } from 'vue';
import type { AuiEndBy, AuiTaskStatus } from '@auipage/core';

export type ChatContentPart =
    | { type: "text"; text: string }
    | { type: "loading"; text: string }
    | { type: "thinking"; text: string }
    | ToolCallPart;

export interface ToolCallPart {
    type: "tool-call";
    id: string;
    name: string;
    args: any;
    phase: "pending" | "executing" | "result";
    status: "pending" | "success" | "error";
    result?: any;
    render?: Component<any>;
    taskId?: string;
    stop?: () => boolean;
    cancel?: () => boolean;
    call?: (result: unknown) => void;
    uiResult?: unknown;
    uiStatus?: "success" | "error";
}

export interface ChatMessage {
    id: string;
    role: "user" | "assistant";
    parts: ChatContentPart[];
}

export interface ThreadListItem {
    threadId: string;
    title?: string;
    status: "regular" | "archived";
}

export type AuiTaskViewStatus = "idle" | "running" | AuiTaskStatus;

export interface AuiStoreState {
    messages: ChatMessage[];
    threads: ThreadListItem[];
    activeThreadId?: string;
    composerValue: string;
    isExecuting: boolean;
    taskStatus: AuiTaskViewStatus;
    endBy?: AuiEndBy;
    error: string | null;
    contentVersion: number;
}

/** Vue 的 reactive store 实例；字段可直接读写 */
export type AuiStore = AuiStoreState;
