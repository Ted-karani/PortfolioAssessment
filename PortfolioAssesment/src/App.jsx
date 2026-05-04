import { useState } from 'react'
import Header from './Header'
import Form from './Form';
import ProjectList from './ProjectList';

export default function App(){
  const [projects , modifyProjects] = useState([
    {
      id: 1,
      title: "Rock Paper Scissors game",
      description: "I created this game for fun. Hope you enjoy it. Here is the link for the game, https://ted-karani.github.io/Rock-paper-scissors/"
    },
    {
      id: 2,
      title: "Netflix Profile select page",
      description: "Here is a netflix log in project with very enticing responsive designs, https://github.com/Ted-karani/Netflix-trial.git"
    }
  ]);

  function addNewProject(title , description) {
    const newProject = {
      
      title,
      description,
    };
    modifyProjects([...projects,  newProject])
  }
    return(
      <div>
    <Header/>
    <Form addNewProject = {addNewProject}/>
    <div className='listPart'>
  
    <ProjectList projects={projects}/>
    </div>
    </div>
  )
}