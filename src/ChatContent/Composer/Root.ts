import { defineComponent, h } from "vue";

export default defineComponent({
    name: "ChatContent.Composer.Root",
    inheritAttrs: false,
    setup(_props, { slots, attrs }) {
        return () => {
            const { onSubmit, ...rest } = attrs;
            return h(
                "form",
                {
                    ...rest,
                    class: ["aui-composer-root", attrs.class].filter(Boolean).join(" "),
                    onSubmit: (e: Event) => {
                        e.preventDefault();
                        (onSubmit as ((e: Event) => void) | undefined)?.(e);
                    },
                },
                slots.default?.()
            );
        };
    },
});
