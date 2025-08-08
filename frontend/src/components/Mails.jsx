import React, { useEffect } from 'react'
import Mail from './Mail'
import useGetAllEmails from '../hooks/useGetAllEmails';
import { useSelector } from 'react-redux';

const Mails = () => {
  useGetAllEmails()
  const { emails } = useSelector(store => store.app)

  // console.log("Rendering emails:", emails)

  if (!emails || !Array.isArray(emails)) {
    return <div>Loading emails...</div>
  }

  return (
    <div>
      {
        emails.map((email, index) => {
          if (!email || !email._id) {
            console.warn(`Skipping invalid email at index ${index}:`, email)
            return null
          }
          return <Mail key={email._id} email={email} />
        })
      }
    </div>
  )
}

export default Mails
