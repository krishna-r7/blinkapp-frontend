import { useState } from "react";
import ReactFlow, {
    Background,
    Controls,
    useNodesState,
    useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";
import { Input, Button, Form, message } from "antd";
import { PlayCircleOutlined } from "@ant-design/icons";
import "antd/dist/reset.css";
import { useEffect } from "react";
import useBaseHandler from "@/hooks/useBaseHandler";

const { TextArea } = Input;

const { askAi, savePrompt } = useBaseHandler();

const InputNode = ({ data }) => {
    const [form] = Form.useForm();

    return (
        <div style={styles.inputNode}>
            <div style={styles.nodeHeader}>🧠 Input</div>

            <Form
                form={form}
                layout="vertical"
                initialValues={{ prompt: data.value }}
                onValuesChange={(changedValues) => {
                    data.onChange(changedValues.prompt);
                }}
            >
                <Form.Item
                    name="prompt"
                    rules={[{ required: true, message: "Please enter prompt" }]}
                    style={{ marginBottom: 0 }}
                >
                    <TextArea
                        className="nodrag"
                        placeholder="Type your prompt..."
                        autoSize={{ minRows: 3 }}
                        style={styles.textarea}
                    />
                </Form.Item>
            </Form>
        </div>
    );
};

// Result Node
const ResultNode = ({ data }) => {
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (saved) return;

    setLoading(true);
    try {
      await data.onSave({
        prompt: data.prompt,
        answer: data.value,
      });

      message.success("Saved successfully");
      setSaved(true);
    } catch (err) {
      message.error("Save failed");
    } finally {
      setLoading(false);
    }
  };

  const showSave =
    data.prompt &&
    data.value &&
    data.value !== "⏳ Thinking..." &&
    data.value !== "AI response will appear here...";

  return (
    <div style={styles.resultNode}>
      <div style={styles.nodeHeader}>⚡ Result</div>

      <div style={styles.resultText}>
        {data.value || "AI response will appear here..."}
      </div>

      {showSave && (
        <Button
          type={saved ? "default" : "primary"}
          size="small"
          loading={loading}
          disabled={saved}
          style={{ marginTop: 8 }}
          onClick={handleSave}
        >
          {saved ? "Saved" : "Save"}
        </Button>
      )}
    </div>
  );
};

const nodeTypes = {
    inputNode: InputNode,
    resultNode: ResultNode,
};

export default function HomePage() {
    const [input, setInput] = useState("");
    


    useEffect(() => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === "1") {
                    return {
                        ...node,
                        data: { ...node.data, value: input, onChange: setInput },
                    };
                }
                return node;
            })
        );
    }, [input]);


    const [nodes, setNodes, onNodesChange] = useNodesState([
        {
            id: "1",
            type: "inputNode",
            position: { x: 100, y: 120 },
            data: { value: input, onChange: setInput }
        },
        {
            id: "2",
            type: "resultNode",
            position: { x: 420, y: 120 },
            data: { value: "", prompt: "", onSave: savePrompt },
        },
    ]);

    // Edges state
    const [edges, setEdges, onEdgesChange] = useEdgesState([
        {
            id: "e1-2",
            source: "1",
            target: "2",
            animated: true,
            style: { stroke: "#6366f1", strokeWidth: 2 },
        },
    ]);

    //  Run Flow
    const handleRun = async () => {
        if (!input) {
            return message.error("Please enter a prompt");
        }

        // Show loading immediately
        setNodes((nds) =>
            nds.map((node) =>
                node.id === "2"
                    ? {
                        ...node,
                        data: { ...node.data, value: "⏳ Thinking..." },
                    }
                    : node
            )
        );

        try {
            const currentInput = input; // preserve value

            const res = await askAi({ prompt: currentInput });

            // console.log(res);
            setNodes((nds) =>
                nds.map((node) =>
                    node.id === "2"
                        ? {
                            ...node,
                            data: {
                                ...node.data,
                                value: `${res || "No response"}`,
                                prompt: currentInput,
                            },
                        }
                        : node
                )
            );
        } catch (err) {
            message.error("Something went wrong");
        }
    };
    return (
        <div style={styles.container}>
            <Button
                type="primary"
                icon={<PlayCircleOutlined />}
                style={styles.runButton}
                onClick={handleRun}
            >
                Run Flow
            </Button>

            <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
            >
                <Background gap={16} size={1} color="#e5e7eb" />
                <Controls />
            </ReactFlow>
        </div>
    );
}


const styles = {
    container: {
        height: "100vh",
        background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
    },

    runButton: {
        position: "absolute",
        top: 20,
        left: 20,
        zIndex: 10,
        borderRadius: 8,
        fontWeight: 600,
        boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
    },

    nodeHeader: {
        fontSize: 14,
        fontWeight: 600,
        marginBottom: 6,
    },

    textarea: {
        borderRadius: 6,
        border: "1px solid #e5e7eb",
    },

    inputNode: {
        padding: 12,
        borderRadius: 12,
        width: 230,
        background: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(10px)",
        border: "1px solid #6366f1",
        boxShadow: "0 8px 20px rgba(99,102,241,0.15)",
    },

    resultNode: {
        padding: 12,
        borderRadius: 12,
        width: 252,        // initial width
        height: 150,       // initial height
        background: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(10px)",
        border: "1px solid #10b981",
        boxShadow: "0 8px 20px rgba(16,185,129,0.15)",
        display: "flex",
        flexDirection: "column",
    },

    resultText: {
        marginTop: 8,
        fontSize: 13,
        color: "#374151",
        lineHeight: 1.5,
        overflow: "auto",     // scroll when needed
        flexGrow: 1,          // fills remaining space
    },
};