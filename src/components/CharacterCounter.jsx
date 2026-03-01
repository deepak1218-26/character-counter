import React, { useState } from "react";

const CharacterCounter = () => {
  const maxLimit = 200;

  const [text, setText] = useState("");

  const characterCount = text.length;
  const wordCount =
    text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  const remaining = maxLimit - characterCount;
  const isExceeded = characterCount > maxLimit;
  const isWarning =
    characterCount > maxLimit * 0.8 && !isExceeded;

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleReset = () => {
    setText("");
  };

  return (
    <div className="container">
      <h1>Live Character Counter</h1>

      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Start typing here..."
        className={isExceeded ? "error" : ""}
      />

      <div className="info">
        <p>Characters: {characterCount}</p>
        <p>Words: {wordCount}</p>
        <p>Remaining: {remaining}</p>
      </div>

      {isWarning && (
        <p className="warning">
          You are nearing the limit!
        </p>
      )}

      {isExceeded && (
        <p className="error-text">
          Character limit exceeded!
        </p>
      )}

      <button onClick={handleReset}>
        Clear
      </button>
    </div>
  );
};

export default CharacterCounter;