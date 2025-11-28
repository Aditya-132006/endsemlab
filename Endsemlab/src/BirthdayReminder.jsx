import React, { useState } from "react";

function BirthdayReminder() {
  const [students] = useState([
    { name: "Ravi", dob: "2006-11-28" },
    { name: "Aditya", dob: "2003-11-28" },
    { name: "Revanth", dob: "2003-11-28" }
  ]);

  const today = new Date().toISOString().slice(5, 10); // MM-DD
  const birthdaysToday = students.filter(
    (s) => s.dob.slice(5, 10) === today
  );

  return (
    <div className="container">
      <h1>Birthday Reminder</h1>
      {birthdaysToday.length > 0 ? (
        <div className="birthdays-list">
          {birthdaysToday.map((student) => (
            <div key={student.name} className="birthday-card">
              <div className="birthday-message">
                Today is {student.name}'s Birthday! 
              </div>
              <div className="person-info">
                <p>Wishing you a fantastic day!</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-birthdays">No birthdays today.</p>
      )}
    </div>
  );
}

export default BirthdayReminder;
