import React from 'react';

const Skill = (props) => {
  console.log(props.skill);
  return (
    <div className="col-3">
      <img src={props.skill.image} width="75" height="75" />
      <h4>{props.skill.name}</h4>
      <p>{props.skill.text}</p>
    </div>
  );
};
export default Skill;
