import type { TaskEndPayload } from "@auipage/core";
import type { AuiStore } from "../store";

/** 任务开始：记录本轮开始前的消息长度，供取消回滚使用 */
export function beginTask(store: AuiStore): number {
    const startLength = store.messages.length;
    store.isExecuting = true;
    store.taskStatus = "running";
    store.endBy = undefined;
    store.error = null;
    return startLength;
}

/** 从 core 的 ChatContentMessage 里取纯文本，用于取消后还原输入框 */
export function textOf(message: any): string {
    if (!message) return "";
    if (typeof message.content === "string") return message.content;
    return (message.content ?? [])
        .filter((part: any) => part?.type === "text" && typeof part.text === "string")
        .map((part: any) => part.text)
        .join("");
}

/**
 * 任务结束：四态统一落到 store。
 * cancelled 额外把本轮消息回滚到 beginTask 的快照长度，并还原用户原文。
 */
export function finishTask(
    store: AuiStore,
    payload: TaskEndPayload,
    startLength: number
): void {
    if (payload.status === "cancelled") {
        store.messages = store.messages.slice(0, startLength);
        store.composerValue = store.composerValue || textOf(payload.message);
        store.contentVersion += 1;
        store.isExecuting = false;
        store.taskStatus = payload.status;
        store.endBy = payload.by;
        store.error = null;
        return;
    }

    store.isExecuting = false;
    store.taskStatus = payload.status;
    store.endBy = payload.by;
    store.error = payload.status === "error" ? "任务执行失败" : null;
}
