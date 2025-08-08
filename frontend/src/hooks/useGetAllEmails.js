import { useEffect } from 'react';
import axios from 'axios';
import {useDispatch, useSelector} from 'react-redux'
import { setEmails } from '../redux/appSlice';
const useGetAllEmails = () => {
  const dispatch = useDispatch()
  const {email} = useSelector(store => store.app)
  useEffect(() => {
    const fetchEmails = async () => {
      try {
        const res = await axios.get('/api/v1/email/getAllEmailById', {
          withCredentials: true,  // send cookies for auth
        });
       
        dispatch(setEmails(res.data.emails))
        // dispatch or set state here if needed
      } catch (err) {
        console.error('Error fetching emails:', err);
      }
    };

    fetchEmails();
  }, []);
};

export default useGetAllEmails;
