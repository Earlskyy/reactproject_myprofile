function Skills() {
  const skills = ['Photography', 'Photo Editing', 'Videography', 'Video Editing'];

  return (
    <ul>
      <h1 className="myskills">My Skills</h1>
      {skills.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  );
}

export default Skills;
