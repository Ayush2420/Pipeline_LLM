
import BaseNode from "../component/baseNode";
import {useAutoResizeTextEditor} from "../hooks/useAutoResizeTextEditor";

export const PromptNode = ({ id, data }) => {
    const {
        currText,
        textAreaRef,
        handleTextChange,
        nodeWidth
    } = useAutoResizeTextEditor(data?.prompt || "You are a helpful AI assistant...");


    return (
        <BaseNode
            id={id}
            title="Prompt"
            outputs={[
                {
                    id: "prompt",
                },
            ]}
            style={{
                width: nodeWidth,
            }}
        >
            <label>
                Prompt:
                <textarea
                    ref={textAreaRef}
                    rows={4}
                    value={currText}
                    onChange={handleTextChange}
                    placeholder="Enter your AI prompt..."
                />
            </label>
        </BaseNode>
    );
};