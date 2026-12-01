import { defineComponent, h } from "vue";
import { useThreadListItem } from "../ItemContext";
import { useAuiContext } from "../../Context";

export default defineComponent({
    name: "ThreadList.Item.Trigger",
    inheritAttrs: false,
    setup(_props, { slots, attrs }) {
        const { thread } = useThreadListItem();
        const { aui, store } = useAuiContext();

        return () => {
            const isExecuting = store.isExecuting;
            const attrsDisabled =
                attrs.disabled !== undefined && attrs.disabled !== false;
            // 摘出 onClick，避免 attrs 与显式 onClick 被 h() 合并后再手动调用两次
            const { onClick, ...rest } = attrs;
            return h(
                "button",
                {
                    ...rest,
                    type: "button",
                    disabled: attrsDisabled || isExecuting,
                    "data-disabled": isExecuting || undefined,
                    class: ["aui-item-trigger", attrs.class].filter(Boolean).join(" "),
                    onClick: (e: MouseEvent) => {
                        e.preventDefault();
                        if (!aui.isExecuting && thread.status === "regular") {
                            aui.activeThread(thread.threadId);
                        }
                        (onClick as ((e: MouseEvent) => void) | undefined)?.(e);
                    },
                },
                slots.default?.()
            );
        };
    },
});
