import { useState } from "react";

export default function FunText({ text }: { text: string }) {
    const characters = text.split("");
    const char_spacing = 10; // Adjust the gap between characters as needed

    const [characterData, setCharacterData] = useState(
        characters.map((char, i) => ({
            char,
            x: i * char_spacing,
            y: 0,
            rotation: 0,
        }))
    );

    return (
        <div>
            {characterData.map((character, index) => (
                <span key={index}>{character.char}</span>
            ))}
        </div>
    );
}