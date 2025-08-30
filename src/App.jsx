import StudentInfo from "./components/studentInfo/StudentInfo"
import studentDetails from "./components/studentInfo/StudentDetails"

function App() {
  
  // const studentDetails = [
  //   { name: "Shahin", age: 25, address: "Mirpur", ride:"Nisan" },
  //   { name: "Ashraf", age: 26, address: "Pirpur", ride: "BMW" },
  //   { name: "Fagil", age: 22, address: "Nomanpur", ride: "Range-Rover" },
  //   { name: "Kamil", age: 44, address: "Kazipur", ride: "Mercedez-Benz" },
  // ]
  
  return (
    <>
      {
        studentDetails.map((item) => (
          <StudentInfo details={item} />
          
        ))
      }
    </>
  )
}

export default App
