import React, { useState, useRef } from "react";

function App() {
  const [courses, setCourses] = useState([
    "Introduction to programming",
    "Data Structures",
    "Algorithm",
    "Database Systems",
    "Web development"
  ]);

  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (index) => {
    dragItem.current = index;
  };

  const handleDragEnter = (index) => {
    dragOverItem.current = index;
  };

  const handleDrop = () => {
    const updatedCourses = [...courses];
    const draggedItemContent = updatedCourses[dragItem.current];

    updatedCourses.splice(dragItem.current, 1);
    updatedCourses.splice(dragOverItem.current, 0, draggedItemContent);

    setCourses(updatedCourses);

    dragItem.current = null;
    dragOverItem.current = null;
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Simple Course List Application</h2>

      <ul style={{ listStyle: "none", padding: 0, width: "280px" }}>
        {courses.map((course, index) => (
          <li
            key={index}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragEnd={handleDrop}
            style={{
              padding: "10px",
              margin: "6px 0",
              background: "#000000ff",
              border: "1px solid #9ac7e8",
              cursor: "grab"
            }}
          >
            {course}
          </li>
        ))}
      </ul>

      <h3>Updated Order:</h3>
      <p>{courses.join(", ")}</p>
    </div>
  );
}

export default App;
