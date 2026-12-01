import type { AuiStore } from "../../store";
import type { AuiPage } from "@auipage/core";

/**
 * 发送消息共享逻辑
 * 执行态由 core 的 task:start / task:end 驱动，这里只负责清空输入与错误兜底
 */
export async function sendMessage(aui: AuiPage, store: AuiStore) {
    const text = store.composerValue.trim();
    if (!text || aui.isExecuting) return;

    store.composerValue = "";

    const message = {
        role: "user" as const,
        content: [{ type: "text", text }],
    };

    try {
        await aui.sendMessage(message);
    } catch (err: any) {
        // 用户取消不算失败，界面已经回滚
        if (err === "已取消") return;
        store.error = err?.message || String(err);
        if (!store.composerValue) store.composerValue = text;
    }
}
