import { defineComponent, h } from "vue";
import { useAuiContext } from "../../Context";

/**
 * Composer 取消按钮
 * 任务执行中调用 aui.cancel()：中断底层请求，回滚本轮界面，
 * 并把这一轮标记为 cancelled；sendMessage 会以「已取消」reject。
 */
export default defineComponent({
    name: "ChatContent.Composer.Cancel",
    inheritAttrs: false,
    setup(_props, { slots, attrs }) {
        const { store, aui } = useAuiContext();

        return () => {
            const isExecuting = store.isExecuting;
            const attrsDisabled =
                attrs.disabled !== undefined && attrs.disabled !== false;
            const { onClick, ...rest } = attrs;
            return h(
                "button",
                {
                    ...rest,
                    type: "button",
                    disabled: attrsDisabled || !isExecuting,
                    "data-disabled": !isExecuting || undefined,
                    class: ["aui-composer-cancel", attrs.class]
                        .filter(Boolean)
                        .join(" "),
                    onClick: (e: MouseEvent) => {
                        e.preventDefault();
                        if (aui.isExecuting) aui.cancel();
                        (onClick as ((e: MouseEvent) => void) | undefined)?.(e);
                    },
                },
                slots.default?.() ?? "取消"
            );
        };
    },
});
