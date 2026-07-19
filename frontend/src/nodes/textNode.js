// textNode.js

import BaseNode from "../component/baseNode";
import {useAutoResizeTextEditor} from "../hooks/useAutoResizeTextEditor";
import {extractVariables} from "../utils/extractVariables";
import {useMemo} from "react";
import { useEffect } from "react";
import { useUpdateNodeInternals } from "reactflow";

export const TextNode = ({ id, data }) => {
    const {
        currText,
        textAreaRef,
        handleTextChange,
        nodeWidth
    } = useAutoResizeTextEditor(data?.text || "{{input}}");
    const updateNodeInternals = useUpdateNodeInternals();

    const variables = useMemo(
        () => extractVariables(currText),
        [currText]
    );
    const inputs = variables.map((variable) => ({
        id: variable,
        label: variable,
    }));

    useEffect(() => {
        updateNodeInternals(id);
    }, [variables, id, updateNodeInternals]);
  return (
      <BaseNode
          id={id}
          title="Text"
          inputs={inputs}
          outputs={[
              {
                  id: "output",
              },
          ]}
          style={{
              width: nodeWidth,
          }}
      >
          <label>
              Text:
              <textarea
                  ref={textAreaRef}
                  value={currText}
                  onChange={handleTextChange}
                  placeholder="Enter text..."
                  rows={3}
              />
          </label>
      </BaseNode>

    // <div style={{width: 200, height: 80, border: '1px solid black'}}>
    //   <div>
    //     <span>Text</span>
    //   </div>
    //   <div>
    //     <label>
    //       Text:
    //       <input
    //         type="text"
    //         value={currText}
    //         onChange={handleTextChange}
    //       />
    //     </label>
    //   </div>
    //   <Handle
    //     type="source"
    //     position={Position.Right}
    //     id={`${id}-output`}
    //   />
    // </div>
  );
}
