const projectStatus = {
  PENDING:{
    description: 'Pending Execution',
  },
  SUCCESS:{
    description: 'Executed Successfully',
  },
  FAILURE:{
    description: 'Execution Failed'
  }
}

class ProjectIdea{
  constructor(title, description, status = projectStatus.PENDING){
    this.title = title;
    this.description = description;
    this.status = status;
  }

  updateProjectStatus(newStatus){
     this.status = newStatus;
  }
}

class ProjectIdeaBoard{
 
  constructor(title){
    this.title = title;
    this.ideas = []
  }

   pin(ideas){
    this.ideas.push(ideas);
  }

  unpin(){
    this.ideas.pop();
  }

  count(){
    return this.ideas.length;
  }

  formatToString(ideas){
     if(this.ideas.length == 0){
      return `${ideas.title} has ${this.count()} idea(s)\n`
    }else{
      return `${ideas.title} has ${this.count()} ideas(s)
    ${ideas.title} (${ideas.status.description}) - ${ideas.description}`
    }
  }
}

console.log('***** IDEA *****')

 let idea1 = new ProjectIdea("Smart Window Locks", "An automation project allowing users to lock, unlock windows automatically based on weather conditions.");

 let idea2 = new ProjectIdea("Fitness Tracker App", "An app that tracks user workouts, diet, and sleep patterns.")

 let idea3 = new ProjectIdea("Online Used Video Games Store", "An online platform where users can buy second hand physical copies of video games from other users.")

idea1.updateProjectStatus(projectStatus.FAILURE)

idea2.updateProjectStatus(projectStatus.SUCCESS)

idea3.updateProjectStatus(projectStatus.PENDING)

let projectBoard1 = new ProjectIdeaBoard("Empty Board");
// projectBoard1.pin(idea1);

let projectBoard2 = new ProjectIdeaBoard("Tech projects Board");
projectBoard2.pin(idea2);

let projectBoard3 = new ProjectIdeaBoard("Smart Home System");
projectBoard3.pin(idea3)


console.log('******************')
console.log(projectBoard1);
console.log('******************')
console.log(projectBoard2);
console.log('******************')
console.log(projectBoard3);


console.log(projectBoard1.formatToString(idea1))
