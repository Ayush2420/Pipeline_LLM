import { useState } from "react";
import BaseNode from "../component/baseNode";

export const MergeNode = ({ id, data }) => {
    const [strategy, setStrategy] = useState(
        data?.strategy || "Append"
    );

    return (
        <BaseNode
            id={id}
            title="Merge"
            inputs={[
                {
                    id: "input1",
                    style: { top: "35%" },
                },
                {
                    id: "input2",
                    style: { top: "65%" },
                },
            ]}
            outputs={[
                {
                    id: "output",
                },
            ]}
        >
            <label>
                Strategy:
                <select
                    value={strategy}
                    onChange={(e) => setStrategy(e.target.value)}
                >
                    <option value="Append">Append</option>
                    <option value="Replace">Replace</option>
                    <option value="Combine">Combine</option>
                </select>
            </label>
        </BaseNode>
    );
};