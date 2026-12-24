import React from 'react'
import {useParams} from 'react-router-dom'

function User() {
    const {userid} = useParams()
    return (
    <div className = "p-4 bg-gray-600 text-4xl text-white text-center">
      User:{userid}
    </div>
  )
}

export default User
