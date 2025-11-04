import React from 'react';
import { render } from 'react-dom';
import Skill from './Skill.jsx';

const Skills = (props) => {
  
  console.log(props.skills[0]);

  const formattedSkills = props.skills.map(myFunction);
  function myFunction(skillObj, index) {
    return <Skill skill={skillObj} />;
  }

  // const formattedSkills = props.skills.map( (skillObj, index) => {
  //   return <Skill skill={skillObj} />;
  // } );

  console.log(formattedSkills);

  return (
    <div className="container">
      <div className="row">
        {/* <Skill skill={props.skills[0]} />
        <Skill skill={props.skills[1]} />
        <Skill skill={props.skills[2]} />
        <Skill skill={props.skills[3]} />  */}

        {formattedSkills}
      </div>
    </div>
  );
};

export default Skills;
