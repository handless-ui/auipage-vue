import type {
    DefineComponent,
    SlotsType,
    ComputedOptions,
    MethodOptions,
    ComponentOptionsMixin,
    PublicProps,
} from 'vue';
import type { ChatContentComposerType } from './Composer';
import type { ChatContentPart as StoreChatContentPart, ChatMessage as StoreChatMessage } from '../store';

export type ChatContentPart = StoreChatContentPart;
export type ChatMessage = StoreChatMessage;

/**
 * 带默认作用域插槽的组件
 * DefineComponent 第 13 个泛型才是 SlotsType，中间参数必须补齐
 */
type ScopedComponent<Scope> = DefineComponent<
    {},
    {},
    {},
    ComputedOptions,
    MethodOptions,
    ComponentOptionsMixin,
    ComponentOptionsMixin,
    {},
    string,
    PublicProps,
    {},
    {},
    SlotsType<{ default: Scope }>
>;

export interface ChatContentType {
    Root: DefineComponent;
    Viewport: DefineComponent;
    /** 默认插槽逐条消息执行，作用域为 { message } */
    Messages: ScopedComponent<{ message: ChatMessage }>;
    /** 默认插槽逐个片段执行，作用域为 { part } */
    Parts: ScopedComponent<{ part: ChatContentPart }>;
    Composer: ChatContentComposerType;
}
