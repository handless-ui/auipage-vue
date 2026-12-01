import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import Input from "../../src/ChatContent/Composer/Input";
import Send from "../../src/ChatContent/Composer/Send";
import { AuiContextKey } from "../../src/Context";
import { createAuiStore } from "../../src/store";

describe("Composer.Input 事件转发", () => {
    it("先写 store，再调用用户 onInput", async () => {
        const store = createAuiStore();
        const onInput = vi.fn();
        const wrapper = mount(Input, {
            attrs: { onInput },
            global: { provide: { [AuiContextKey]: { store, aui: { isExecuting: false } } } },
        });

        const textarea = wrapper.get("textarea");
        (textarea.element as HTMLTextAreaElement).value = "你好";
        await textarea.trigger("input");

        expect(store.composerValue).toBe("你好");
        expect(onInput).toHaveBeenCalledTimes(1);
    });

    it("Ctrl+Enter 发送，并照样转发用户 onKeydown", async () => {
        const store = createAuiStore();
        store.composerValue = "发送内容";
        const onKeydown = vi.fn();
        const send = vi.fn().mockResolvedValue(undefined);
        const wrapper = mount(Input, {
            attrs: { onKeydown },
            global: {
                provide: {
                    [AuiContextKey]: { store, aui: { isExecuting: false, sendMessage: send } },
                },
            },
        });

        await wrapper.get("textarea").trigger("keydown", { key: "Enter", ctrlKey: true });

        expect(send).toHaveBeenCalledWith({
            role: "user",
            content: [{ type: "text", text: "发送内容" }],
        });
        expect(store.composerValue).toBe("");
        expect(onKeydown).toHaveBeenCalledTimes(1);
    });
});

describe("Composer.Send 事件不重复转发", () => {
    it("点击只调用一次用户 onClick，同时发送消息", async () => {
        const store = createAuiStore();
        store.composerValue = "发送内容";
        const onClick = vi.fn();
        const send = vi.fn().mockResolvedValue(undefined);
        const wrapper = mount(Send, {
            attrs: { onClick },
            global: {
                provide: {
                    [AuiContextKey]: { store, aui: { isExecuting: false, sendMessage: send } },
                },
            },
        });

        await wrapper.get("button").trigger("click");

        expect(send).toHaveBeenCalledTimes(1);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(store.composerValue).toBe("");
    });
});
