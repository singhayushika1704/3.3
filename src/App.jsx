import Student from "./classes/Student";
import Teacher from "./classes/Teacher";
import PersonCard from "./components/PersonCard";

function App() {

  const people = [
    new Student("Anuj", 20, "AI & ML"),
    new Teacher("Dr. Sharma", 45, "Computer Science"),
    new Student("Rohan", 19, "Data Science"),
  ];

  return (
    <div style={{
      display:"flex",
      gap:"20px",
      justifyContent:"center",
      marginTop:"50px",
      flexWrap:"wrap"
    }}>
      {people.map((p, index) => (
        <PersonCard key={index} person={p}/>
      ))}
    </div>
  );
}

export default App;
