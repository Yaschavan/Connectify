import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import useAuthUser from '../hooks/useAuthUser';
import { useQuery } from '@tanstack/react-query';
import { getStreamToken } from '../lib/api';

import {
  StreamVideo,
  StreamVideoClient,
  StreamCall,
  CallControls,
  SpeakerLayout,
  StreamTheme,
  CallingState,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import toast from 'react-hot-toast';
import PageLoader from '../components/PageLoader';

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const CallPage = () => {
  const {id:callId} = useParams()
  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [isConnecting, setIsConnecting] = useState(true);

  const {authUser, isLoading } = useAuthUser();

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    // enabled will be depend on this state
    enabled: !!authUser,
  });

  useEffect(() => {
    
    const initCall = async () => {
      if(!tokenData.token || !authUser || !callId) return;

      try {
        console.log("Initializing Stream Video Client...");

        //Creating user object
        const user = {
          id: authUser._id,
          name: authUser.fullname,
          image: authUser.profilePic,
        }

        const videoClient = new StreamVideoClient({
          apiKey: STREAM_API_KEY,
          user,
          token: tokenData.token,

        })

        //creating call instance
        const callInstance = videoClient.call("default", callId);

        //join the call create is an option
        await callInstance.join({create:true})

        console.log("Called joined successfully...");
        
        // updating our state
        setClient(videoClient);
        setCall(callInstance);
      } catch (error) {
        console.error("Error joining the call: ", error);
        toast.error("Could not join the call. Please try again...")
      } finally{
        // updating our loading state
        setIsConnecting(false);
      }
    };

    initCall()

    //dependency
  }, [tokenData, authUser, callId]);

  //if we are in the loading state put the pageloader

  if(isLoading || isConnecting) return <PageLoader/>;
  

  return (
    <div className='h-screen flex flex-col items-center justify-center'>
    <div className='relative'>
      {client && call ? (
        <StreamVideo client={client}>
          <StreamCall call={call}>
            {/* we will create callcontent */}
            <CallContent />

          </StreamCall>
        </StreamVideo>
      ) : (
        <div className="flex items-center justify-center h-full">
          <p> Could not initialize a call. Please refresh or try again later.</p>

        </div>
      )}
    </div>
    </div>
  );
};

const CallContent = () => {
  const {useCallCallingState} = useCallStateHooks()
  const callingState = useCallCallingState()

  const navigate = useNavigate();

  //when user ed the call redirect it to home page
  if(callingState == CallingState.LEFT) return navigate("/");

  return (
    <StreamTheme>
      <SpeakerLayout/>
      <CallControls/>
    </StreamTheme>

  );
};

export default CallPage;