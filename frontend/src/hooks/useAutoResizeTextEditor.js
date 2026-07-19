import { useState, useRef } from "react";

export const useAutoResizeTextEditor= (initialValue = "") => {
    const [currText, setCurrText] = useState(initialValue);
    const textAreaRef = useRef(null);
    const nodeWidth = Math.min(
          Math.max(currText.length * 8, 250),
          500
      );

    const handleTextChange = (e) => {
        const value = e.target.value;
        setCurrText(value);

        const textarea = textAreaRef.current;

        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    };

    return {
        currText,
        textAreaRef,
        handleTextChange,
        nodeWidth
    };
};