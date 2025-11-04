import React from 'react';
import './style.css';
import Navbar from './Navbar.jsx';
import Developer from './Developer.jsx';
import Blog from './Blog.jsx';
import Skills from './Skills.jsx';
import Skill from './Skill.jsx';

export default function App() {

  const skills = [
    {
      name: 'Java',
      image: 'https://ctechhosting.com/images-354/java.png',
      text: 'List skills technologies here. Aenean commodo ligula eget dolor. Aenean commodo ligula eget dolor. Aenean commodo ligula eget dolor.',
    },
    {
      name: 'JavaScript',
      image: 'https://ctechhosting.com/images-354/python.png',
      text: 'List skills technologies here. Aenean commodo ligula eget dolor. Aenean commodo ligula eget dolor. Aenean commodo ligula eget dolor.',
    },
    {
      name: 'JavaScript',
      image: 'https://ctechhosting.com/images-354/react-dark.jpg',
      text: 'List skills technologies here. Aenean commodo ligula eget dolor. Aenean commodo ligula eget dolor. Aenean commodo ligula eget dolor.',
    },
    {
      name: 'JavaScript',
      image: 'https://ctechhosting.com/images-354/sql.png',
      text: 'List skills technologies here. Aenean commodo ligula eget dolor. Aenean commodo ligula eget dolor. Aenean commodo ligula eget dolor.',
    },
  ];

  return (
    <div>
      <Navbar />
      <Developer />
      <Blog />
      <Skills skills={skills} />
    </div>
  );
}
