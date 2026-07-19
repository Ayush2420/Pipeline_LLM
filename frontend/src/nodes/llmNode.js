// llmNode.js

import { Handle, Position } from 'reactflow';
import BaseNode from "../component/baseNode";

export const LLMNode = ({ id, data }) => {

  return (
      <BaseNode
          id={id}
          title="LLM"
          inputs={[
              {
                  id: "system",
                  style: { top: `${100/3}%` },
              },
              {
                  id: "prompt",
                  style: { top: `${200/3}%` },
              },
          ]}
          outputs={[
              {
                  id: "response",
              },
          ]}
      >
          <span>This is an LLM.</span>
      </BaseNode>

    // <div style={{width: 200, height: 80, border: '1px solid black'}}>
    //   <Handle
    //     type="target"
    //     position={Position.Left}
    //     id={`${id}-system`}
    //     style={{top: `${100/3}%`}}
    //   />
    //   <Handle
    //     type="target"
    //     position={Position.Left}
    //     id={`${id}-prompt`}
    //     style={{top: `${200/3}%`}}
    //   />
    //   <div>
    //     <span>LLM</span>
    //   </div>
    //   <div>
    //     <span>This is a LLM.</span>
    //   </div>
    //   <Handle
    //     type="source"
    //     position={Position.Right}
    //     id={`${id}-response`}
    //   />
    // </div>
  );
}
