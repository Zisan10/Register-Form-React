import React, { useState } from "react";

const UserForm = () => {
  // state defile
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [gender, setGender] = useState("male");
  const [subjects, setSubsjects] = useState({
    english: true,
    math: false,
    physics: false,
  });
  const [resume, setResume] = useState(null);
  const [url, setUrl] = useState();
  const [selectedOption, setSelectedOption] = useState("");
  const [about, setAbout] = useState("");

  // end state define
  // handle area
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(
      firstName,
      lastName,
      email,
      contact,
      gender,
      subjects,
      resume,
      url,
      selectedOption,
      about
    );
  };

  // handleSubjectChange
  const handleSubjectChange = (sub) => {
    setSubsjects((prev) => ({
      ...prev,
      [sub]: !prev[sub],
    }));
  };

  // reset
  const handleReset = () => {
    // Reset all state variables here
    setFirstName("");
    setLastName("");
    setEmail("");
    setContact("");
    setGender("male");
    setSubsjects({
      english: true,
      maths: false,
      physics: false,
    });
    setResume("");
    setUrl("");
    setSelectedOption("");
    setAbout("");
  };

  return (
    <div className="user_form">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        {/* name area */}
        <div className="name">
          <div className="firstName">
            <label htmlFor="name">First Name*</label>
            <input
              type="text"
              name="firstName"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
              }}
              id="firstName"
              placeholder="Enter First Name"
              required
            />
          </div>
          <div className="lastName">
            <label htmlFor="name">Last Name*</label>
            <input
              type="text"
              placeholder="Enter Last Name"
              name="lastName"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
              }}
              id="lastName"
              required
            />
          </div>
        </div>
        {/* email-contact area  */}
        <div className="email_contact">
          <div className="email">
            <label htmlFor="email">Email*</label>
            <input
              type="email"
              placeholder="Enter Email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              id="email"
              required
            />
          </div>
          <div className="contact">
            <label htmlFor="contact">contact*</label>
            <input
              type="number"
              placeholder="Enter Mobile Number"
              name="contact"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
              }}
              id="contact"
              required
            />
          </div>
        </div>
        {/* gender-birthyear */}
        <div className="gender_">
          <div className="gender ">
            <label htmlFor="gender">Gender*</label>
            <div className="gender_sub">
              <div className="gender_child">
                <input
                  type="radio"
                  value="male"
                  name="gender"
                  id="male"
                  checked={gender === "male"}
                  onChange={(e) => {
                    setGender(e.target.value);
                  }}
                  required
                />
                Male
                <input
                  type="radio"
                  value=""
                  name="gender"
                  id="female"
                  checked={gender === "male"}
                  onChange={(e) => {
                    setGender(e.target.value);
                  }}
                  required
                />
                Female
                <input
                  type="radio"
                  value=""
                  name="gender"
                  id="other"
                  checked={gender === "male"}
                  onChange={(e) => {
                    setGender(e.target.value);
                  }}
                  required
                />
                Other
              </div>
            </div>
          </div>
          <div className="subject">
            <label htmlFor="subject">Subject</label>
            <div className="gender_sub">
              <div className="gender_child">
                <input
                  type="checkbox"
                  name="lang"
                  id="english"
                  checked={subjects.english === true}
                  onChange={(e) => {
                    handleSubjectChange("english");
                  }}
                />
                English
                <input
                  type="checkbox"
                  name="lang"
                  id="math"
                  checked={subjects.math === true}
                  onChange={(e) => {
                    handleSubjectChange("math");
                  }}
                />
                Mathmetics
                <input
                  type="checkbox"
                  name="lang"
                  id="physics"
                  checked={subjects.physics === true}
                  onChange={(e) => {
                    handleSubjectChange("physics");
                  }}
                />
                Physics
              </div>
            </div>
          </div>
        </div>
        {/* resume / url / chiose */}
        <div className="rucClass">
          <div className="file">
            <label htmlFor="resume">Upload Resume*</label>
            <input
              type="file"
              name="file"
              id="file"
              onChange={(e) => {
                setResume(e.target.files[0]);
              }}
              required
            />
          </div>
          <div className="url">
            <label htmlFor="url">Website*</label>
            <input
              type="url"
              name="url"
              id="url"
              onChange={(e) => {
                setUrl(e.target.value);
              }}
              placeholder="Enter URL"
              required
            />
          </div>
          <div className="choice">
            <label htmlFor="choice">Select your choice</label>
            <select
              name="select"
              id="select"
              value={selectedOption}
              onChange={(e) => {
                setSelectedOption(e.target.value);
              }}>
              <option value="" disabled>
                Select your Ans
              </option>
              <optgroup label="Beginers">
                <option value="HTML">HTML</option>
                <option value="CSS">CSS</option>
                <option value="JavaScript">JavaScript</option>
              </optgroup>
              <optgroup label="Advance">
                <option value="React">React</option>
                <option value="Node">Node</option>
                <option value="Express">Express</option>
                <option value="MongoDB">MongoDB</option>
              </optgroup>
            </select>
          </div>
        </div>
        <div className="about">
          <label htmlFor="about">About</label>
          <textarea
            name="about"
            id="about"
            cols="30"
            rows="10"
            value={about}
            onChange={(e) => {
              setAbout(e.target.value);
            }}
            placeholder="About your self"
            required></textarea>
        </div>
        {/* button / handle area  */}
        <div className="btn">
          <button type="reset" value="reset" onClick={handleReset}>
            Reset
          </button>
          <button type="submit" value="Submit">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
