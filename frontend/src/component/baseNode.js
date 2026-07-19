import React from "react";
import "./baseNode.css";
import {Handle, Position} from "reactflow";
const BaseNode = ({inputs = [],
                      outputs = [],
                      title,
                      children,
                      id,
                      style={},}) => {
    return(
        <div className="base-node" style={style}>
            {inputs.map((input, index) => (
                <Handle
                    key={input.id}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${input.id}`}
                    style={{
                        top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
                    }}
                />
            ))}
            <div className="base-node-header">
                <strong>{title}</strong>
            </div>

            <div className="base-node-body">
                {children}
            </div>

            {outputs.map((handle) => (
                <Handle
                    key={handle.id}
                    type="source"
                    position={Position.Right}
                    id={`${id}-${handle.id}`}
                    style={handle.style}
                />
            ))}
        </div>
    )
}
export default BaseNode