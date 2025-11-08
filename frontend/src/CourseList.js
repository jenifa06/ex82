import axios from 'axios';
import { useState, useEffect } from 'react';

function CourseList() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/courses')
      .then(res => setCourses(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Course List</h2>
      {courses.map(c => (
        <div key={c._id}>
          <h3>{c.name}</h3>
          <p>{c.description}</p>
          <p><b>Instructor:</b> {c.instructor}</p>
          <p><b>Duration:</b> {c.duration}</p>
        </div>
      ))}
    </div>
  );
}

export default CourseList;
