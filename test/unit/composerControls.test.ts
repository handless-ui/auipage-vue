import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { AuiContextKey } from "../../src/Context";
import { createAuiStore } from "../../src/store";
import * as ChatContent from "../../src/ChatContent";

function mountControl(
    Control: any,
    executing: boolean,
    aui: Record<string, unknown>,
    onClick = vi.fn()
) {
    const store = createAuiStore();
    store.isExecuting = executing;
    return mount(Control, {
        attrs: { onClick },
        global: { provide: { [AuiContextKey]: { store, aui } } },
    });
}

describe("Composer.Stop / Composer.Cancel", () => {
    it("Stop 执行中调用 aui.stop，并只转发一次用户 onClick", async () => {
        const stop = vi.fn(() => true);
        const onClick = vi.fn();
        const wrapper = mountControl(ChatContent.Composer.Stop, true, {
            isExecuting: true,
            stop,
        }, onClick);
        await wrapper.get("button").trigger("click");

        expect(stop).toHaveBeenCalledTimes(1);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(wrapper.get("button").classes()).toContain("aui-composer-stop");
    });

    it("Cancel 执行中调用 aui.cancel，并只转发一次用户 onClick", async () => {
        const cancel = vi.fn(() => true);
        const onClick = vi.fn();
        const wrapper = mountControl(ChatContent.Composer.Cancel, true, {
            isExecuting: true,
            cancel,
        }, onClick);
        await wrapper.get("button").trigger("click");

        expect(cancel).toHaveBeenCalledTimes(1);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(wrapper.get("button").classes()).toContain("aui-composer-cancel");
    });

    it("非执行中两个按钮都禁用，且不调用 aui", async () => {
        const stop = vi.fn(() => true);
        const cancel = vi.fn(() => true);
        const stopWrapper = mountControl(ChatContent.Composer.Stop, false, {
            isExecuting: false,
            stop,
        });
        const cancelWrapper = mountControl(ChatContent.Composer.Cancel, false, {
            isExecuting: false,
            cancel,
        });

        await stopWrapper.get("button").trigger("click");
        await cancelWrapper.get("button").trigger("click");

        expect(stopWrapper.get("button").attributes("disabled")).toBeDefined();
        expect(cancelWrapper.get("button").attributes("disabled")).toBeDefined();
        expect(stop).not.toHaveBeenCalled();
        expect(cancel).not.toHaveBeenCalled();
    });
});
