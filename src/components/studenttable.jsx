import React from 'react'
import './StudentTable.css'

const StudentTable = () => {
    const students = [
        {
            id: 1,
            name: 'shraddha birajdar',
            email: 'shraddha.birajdar@example.com',
            college: 'jspm University',
            batch: '2024'
        },
        {
            id: 2,
            name: 'sneha',
            email: 'sneha.b@example.com',
            college: 'Mumbai University',
            batch: '2024'
        },
        {
            id: 3,
            name: 'ganesh',
            email: 'ganesh.g@example.com',
            college: 'IIT Bombay',
            batch: '2023'
        },
        {
            id: 4,
            name: 'nikita',
            email: 'nikita@example.com',
            college: 'Bangalore Institute',
            batch: '2024'
        },
        {
            id: 5,
            name: 'manu Kumar',
            email: 'manu.kumar@example.com',
            college: 'Chennai College',
            batch: '2023'
        }
    ]

    return (
        <div className="student-table-container">
            <div className="table-header">
                <h2>Students List</h2>
            </div>
            <div className="table-wrapper">
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>Student Name</th>
                            <th>Email</th>
                            <th>College</th>
                            <th>Batch</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.college}</td>
                                <td>{student.batch}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default StudentTable
