import { defineComponent, h } from "vue";
import { useAuiContext } from "../../Context";

export default defineComponent({
    name: "ChatContent.Composer.Stop",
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
                    class: ["aui-composer-stop", attrs.class]
                        .filter(Boolean)
                        .join(" "),
                    onClick: (e: MouseEvent) => {
                        e.preventDefault();
                        if (aui.isExecuting) aui.stop();
                        (onClick as ((e: MouseEvent) => void) | undefined)?.(e);
                    },
                },
                slots.default?.() ?? "停止"
            );
        };
    },
});
