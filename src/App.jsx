import { useEffect, useState } from 'react';
import './App.css'
import axios from 'axios';

function App() {
  const BASE_URL = 'https://student-backend-o4m1.onrender.com'

  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [students, setStudents] = useState([])           //[] indicates that the initial value of students is an empty array
  const [isEdit,setIsEdit] = useState(false)
  const [editId,setEditId] = useState('')

  function handleId(event){
    setId(event.target.value)
  }

  function handleName(event){
    setName(event.target.value)
  }

  function handleCourse(event){
    setCourse(event.target.value)
  }

 async function fetchStudentData(){
  const response =await axios.get(BASE_URL + '/students')   
  setStudents(response.data)
 }
 useEffect(() => {
  fetchStudentData()
 }, [])

  async function sendData(){
    if(isEdit === true){
      const response = await axios.put(BASE_URL + '/students/' + editId, {
      id: id,
      name: name,
      course: course
    })
  window.alert(response.data.message)

    }else{
      const response = await axios.post(BASE_URL + '/students', {
      id: id,
      name: name,
      course: course
    })
  window.alert(response.data.message)

    }
 
 }

 function editStudent(student){
  setId(student.id)
  setName(student.name)
  setCourse(student.course)
  setIsEdit(true)
  setEditId(student.id)
 }

 async function deleteStudent(student){
  const response = await axios.delete(BASE_URL + '/students/' + student.id)
  window.alert(response.data.message)
  fetchStudentData()
 }

  

  return(
    <div className='container'>
      <h1>Student Management System</h1>
      <form className='student-form'>
        <input type="number" placeholder='Student ID' onChange={handleId} value={id}/>
        <input type="text" placeholder='Student name' onChange={handleName} value={name}/>
        <input type="text" placeholder='Course' onChange={handleCourse} value={course}/>
        <button onClick={sendData}>{isEdit ? 'Update' : 'Submit'}</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {students.map(((student) => {
            return(
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td><button className='edit-btn' onClick={() => editStudent(student)}>Edit</button></td>
                <td><button className='delete-btn' onClick={() => {deleteStudent(student)}}>Delete</button></td>
              </tr>
            )
          }))}
        </tbody>
        
       </table>   
     </div>
  )
}

export default App;