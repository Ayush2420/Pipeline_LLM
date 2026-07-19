// submit.js
import './submit.css';
import {useStore} from "./store";
import {ApiEndPoints} from "./network/apiEndPoints";

const apiEndpoint = new ApiEndPoints()
export const SubmitButton = () => {
    const {nodes, edges} = useStore((state) => ({
        nodes: state.nodes,
        edges: state.edges,
    }));
    const handleSubmit = async () => {
        try {
            const response = await fetch(apiEndpoint.submitPipeline, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    nodes,
                    edges,
                }),
            });

            const data = await response.json();

            alert(`Pipeline Summary
            
Nodes: ${data?.num_nodes}
Edges: ${data?.num_edges}
Is DAG: ${data?.is_dag ? "Yes" : "No"}`
            );
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <button className="submit-btn" onClick={handleSubmit}>
                Submit
            </button>
        </div>
    );
}
