import { defineComponent, h, watch, nextTick, ref as vueRef } from "vue";
import { useAuiContext } from "../Context";

export default defineComponent({
    name: "ChatContent.Viewport",
    setup(_props, { slots, attrs }) {
        const { store } = useAuiContext();
        const elRef = vueRef<HTMLElement | null>(null);

        // 用户是否停在底部：只有本来就在底部时才自动跟随，否则不打断阅读
        let atBottom = true;

        const scrollToBottom = () => {
            if (!atBottom) return;
            nextTick(() => {
                const el = elRef.value;
                if (!el) return;
                el.scrollTop = el.scrollHeight;
            });
        };

        watch(() => store.contentVersion, scrollToBottom);

        return () => {
            return h(
                "div",
                {
                    ...attrs,
                    ref: elRef,
                    class: ["aui-chat-content-viewport", attrs.class].filter(Boolean).join(" "),
                    onScroll: (e: Event) => {
                        const el = e.target as HTMLElement;
                        atBottom =
                            el.scrollHeight - el.scrollTop - el.clientHeight <= 24;
                        (attrs.onScroll as ((e: Event) => void) | undefined)?.(e);
                    },
                },
                slots.default?.()
            );
        };
    },
});
