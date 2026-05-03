import { useState } from 'react'
import Header from './Header'
import ProjectCard from './ProjectCard';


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
  function preventDefault(event){
    event.preventDefault();
  }
    return(
      <div>
    <Header/>
    <form onSubmit={preventDefault}>
      <h2>Add new Project</h2>
      {projects.map((project => (
        <ProjectCard key={project.id} project = {project}/>
      )))}
    </form>
    </div>
  )
}