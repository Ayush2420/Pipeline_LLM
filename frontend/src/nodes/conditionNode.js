import { useState } from "react";
import BaseNode from "../component/baseNode";

export const ConditionNode = ({ id, data }) => {
    const [condition, setCondition] = useState(
        data?.condition || "x > 10"
    );

    return (
        <BaseNode
            id={id}
            title="Condition"
            inputs={[
                {
                    id: "input",
                },
            ]}
            outputs={[
                {
                    id: "true",
                    style: { top: "35%" },
                },
                {
                    id: "false",
                    style: { top: "65%" },
                },
            ]}
        >
            <label>
                Condition:
                <input
                    type="text"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    placeholder="e.g. score > 80"
                />
            </label>
        </BaseNode>
    );
};