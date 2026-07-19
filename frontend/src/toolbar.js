// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    const NODE_LIST = [
        { type: "customInput", label: "Input" },
        { type: "llm", label: "LLM" },
        { type: "customOutput", label: "Output" },
        { type: "text", label: "Text" },
        { type: "prompt", label: "Prompt" },
        { type: "api", label: "API" },
        { type: "jsonParser", label: "JSON Parser" },
        { type: "condition", label: "Condition" },
        { type: "merge", label: "Merge" },
    ];

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {NODE_LIST.map((node) => (
                    <DraggableNode
                        key={node.type}
                        type={node.type}
                        label={node.label}
                    />
                ))}
            </div>
        </div>
    );
};
