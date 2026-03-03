import { useState } from "react";

function Register() {

  const genders = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Others", value: "others" }
  ];

  const hobbiesList = [
    { label: "Music", value: "music" },
    { label: "Movies", value: "movies" },
    { label: "Plastic Model", value: "plastic model" }
  ];

  const roles = [
    { label: "General Staff", value: "general staff" },
    { label: "Developer", value: "developer" },
    { label: "System Analyst", value: "system analyst" }
  ];

  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [hobbies, setHobbies] = useState([]);
  const [role, setRole] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  function onHobbiesToggle(event) {
    const value = event.target.value;
    const checked = event.target.checked;

    if (checked) {
      setHobbies((prev) => [...prev, value]);
    } else {
      setHobbies((prev) => prev.filter((item) => item !== value));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitted(true);
  }

  function handleBack() {
    setIsSubmitted(false);
  }

  return (
    <div className="container">
      {
        isSubmitted ? (
          <div>
            <h2>Submit Data</h2>
            <p>Username: <span>{username}</span></p>
            <p>Firstname: <span>{firstname}</span></p>
            <p>Lastname: <span>{lastname}</span></p>
            <p>Gender: <span>{gender}</span></p>
            <p>Hobbies: <span>{hobbies.join(", ")}</span></p>
            <p>Role: <span>{role}</span></p>

            <button onClick={handleBack}>Back to form</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2>Registration Form</h2>

            <label>Username</label>
            <input type="text" onChange={(e) => setUsername(e.target.value)} />

            <label>Firstname</label>
            <input type="text" onChange={(e) => setFirstname(e.target.value)} />

            <label>Lastname</label>
            <input type="text" onChange={(e) => setLastname(e.target.value)} />

            <label>Gender</label>
            {genders.map((item) => (
              <div key={item.value}>
                <input
                  type="radio"
                  name="gender"
                  value={item.value}
                  onChange={(e) => setGender(e.target.value)}
                />
                {item.label}
              </div>
            ))}

            <label>Hobbies</label>
            {hobbiesList.map((item) => (
              <div key={item.value}>
                <input
                  type="checkbox"
                  value={item.value}
                  onChange={onHobbiesToggle}
                />
                {item.label}
              </div>
            ))}

            <label>Role</label>
            <select onChange={(e) => setRole(e.target.value)}>
              <option value="">Select Role</option>
              {roles.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            <br /><br />
            <button type="submit">Submit</button>
          </form>
        )
      }
    </div>
  );
}

export default Register;