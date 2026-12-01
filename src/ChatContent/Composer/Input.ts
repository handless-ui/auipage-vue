import { defineComponent, h } from "vue";
import { useAuiContext } from "../../Context";
import { sendMessage } from "./sendMessage";

export default defineComponent({
    name: "ChatContent.Composer.Input",
    inheritAttrs: false,
    setup(_props, { attrs }) {
        const { store, aui } = useAuiContext();

        return () => {
            // attrs 里的监听器要摘出来手动调用；否则 h() 会把 attrs 与显式 onXxx 合并，
            // 再手动调用一次，用户 handler 会被执行两遍
            const { onInput, onKeydown, ...rest } = attrs;
            return h("textarea", {
                ...rest,
                class: ["aui-composer-input", attrs.class].filter(Boolean).join(" "),
                value: store.composerValue,
                onInput: (e: Event) => {
                    store.composerValue = (e.target as HTMLTextAreaElement).value;
                    (onInput as ((e: Event) => void) | undefined)?.(e);
                },
                onKeydown: (e: KeyboardEvent) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                        e.preventDefault();
                        sendMessage(aui, store);
                    }
                    (onKeydown as ((e: KeyboardEvent) => void) | undefined)?.(e);
                },
            });
        };
    },
});
