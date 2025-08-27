import React, { useState, useCallback } from "react";
import "../stype/ColorPicker.css";

const ColorPicker: React.FC = () => {
  const [color, setColor] = useState<string>("#000000");

  const handleChangeColor = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setColor(e.target.value);
    },
    []
  );

  return (
    <div className="color-picker">
      <div className="color-input">
        <p>Màu người dùng chọn:</p>
        <input type="color" value={color} onChange={handleChangeColor} />
      </div>

      <div className="color-display">
        <p>Màu hiển thị:</p>
        <div className="color-box" style={{ backgroundColor: color }} />
      </div>
    </div>
  );
};

export default ColorPicker;
