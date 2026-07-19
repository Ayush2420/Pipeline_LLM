import { useState } from "react";
import BaseNode from "../component/baseNode";

export const JsonParserNode = ({ id, data }) => {
    const [format, setFormat] = useState(
        data?.format || "JSON"
    );

    return (
        <BaseNode
            id={id}
            title="JSON Parser"
            inputs={[
                {
                    id: "input",
                },
            ]}
            outputs={[
                {
                    id: "output",
                },
            ]}
        >
            <label>
                Format:
                <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                >
                    <option value="JSON">JSON</option>
                    <option value="Pretty JSON">Pretty JSON</option>
                </select>
            </label>

            <small>Parses incoming JSON data.</small>
        </BaseNode>
    );
};