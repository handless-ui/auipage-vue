import { defineComponent, h } from "vue";
import { useAuiContext } from "../../Context";
import { sendMessage } from "./sendMessage";

export default defineComponent({
    name: "ChatContent.Composer.Send",
    inheritAttrs: false,
    setup(_props, { slots, attrs }) {
        const { store, aui } = useAuiContext();

        return () => {
            // 必须在 render 内读取，才能被 reactive 追踪，发送中自动禁用
            const isExecuting = store.isExecuting;
            const attrsDisabled = attrs.disabled !== undefined && attrs.disabled !== false;
            // 摘出 onClick，避免 attrs 与显式 onClick 被 h() 合并后再手动调用两次
            const { onClick, ...rest } = attrs;
            return h(
                "button",
                {
                    ...rest,
                    type: "button",
                    disabled: attrsDisabled || isExecuting,
                    "data-disabled": isExecuting || undefined,
                    class: ["aui-composer-send", attrs.class].filter(Boolean).join(" "),
                    onClick: (e: MouseEvent) => {
                        e.preventDefault();
                        if (!aui.isExecuting) sendMessage(aui, store);
                        (onClick as ((e: MouseEvent) => void) | undefined)?.(e);
                    },
                },
                slots.default?.() ?? "发送"
            );
        };
    },
});
