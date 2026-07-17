let students={
      id:100,
    Name:"Nailo",
    branch:"cse",
    cgp:7.3
}
export function getStudents(req,res){
    res.status(200).json(students);
}