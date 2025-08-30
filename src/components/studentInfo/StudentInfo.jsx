import React from 'react'

const StudentInfo = (props) => {
    console.log(props);
    // if we do destructure - you don't need to right everytime 'props.details'only data variable name...
    const {name,age,address,ride} = props.details
  return (
      <>
          <div className='studentDetails'>
              {/* <h1>Student Name: {props.details.name}</h1> */}
              <h1>Student Name: {name}</h1>
              {/* <h1>Student Age: { props.details.age}</h1> */}
              <h1>Student Age: {age}</h1>
              {/* <h1>Student Address: { props.details.address}</h1> */}
              <h1>Student Address: {address}</h1>
              {/* <h1>Student Ride: { props.details.ride}</h1> */}
              <h1>Student Ride: {ride}</h1>
          </div>
      </>
  )
}

export default StudentInfo