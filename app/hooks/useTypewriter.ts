import { useEffect, useRef, useState } from "react";

export default function useTypewriter(
    text: string,
    speed: number = 50
): string {
    const [displayText, setDisplayText] = useState("");
    const indexRef = useRef(0);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const activeRef = useRef(false);

    useEffect(() => {
        activeRef.current = true;
        indexRef.current = 0;
        setDisplayText("");

        const typeCharacter = () => {
            if (!activeRef.current) return;

            const char = text.charAt(indexRef.current);
            if (!char) return;

            setDisplayText((prev) => prev + char);
            indexRef.current++;

            timeoutRef.current = setTimeout(typeCharacter, speed);
        };

        timeoutRef.current = setTimeout(typeCharacter, speed);

        return () => {
            activeRef.current = false;
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [text, speed]);

    return displayText;
}
