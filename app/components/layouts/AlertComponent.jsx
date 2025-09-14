"use client";
import React, { useState } from "react";

export default function AlertComponent() {
  const [isClose, setIsClose] = useState(false);
  return (
    <div className={`alertWrapper ${isClose && "hidden"}`}>
      <div className="content">
        <div className="infoWrapper">i</div>
        <p>Site en cours de préparation</p>
      </div>
      <div
        onClick={() => {
          setIsClose(true);
        }}
        className="closeBtn"
      >
        X
      </div>
    </div>
  );
}
