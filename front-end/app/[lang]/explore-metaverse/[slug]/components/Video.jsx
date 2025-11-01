"use client";
import Container from "../../../components/Container";
import React, { useState } from "react";
import YouTube from "react-youtube";
import Image from "next/image";

const Video = ({ dict }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHeight, setIsHeight] = useState("470px");
  const [player, setPlayer] = useState(null);

  // Extract YouTube video ID from full URL
  const extractVideoId = (url) => {
    const match = url.match(/[?&]v=([^&]+)/); // Regex to extract 'v' parameter
    if (match && match[1]) return match[1];
    // Handle shortened URLs like youtu.be
    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    return shortMatch && shortMatch[1] ? shortMatch[1] : null;
  };

  const videoId = dict ? extractVideoId(dict.videoUrl) : null;

  // YouTube player ready
  const onReady = (event) => {
    setPlayer(event.target);
  };

  // Play/Pause handler
  const handlePlayPause = () => {
    if (player) {
      if (isPlaying) {
        setIsHeight("470px");
        player.pauseVideo();
      } else {
        setIsHeight("650px");
        player.playVideo();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // YouTube player options
  const opts = {
    height: "100%",
    width: "100%",
    playerVars: {
      autoplay: 0, // Autoplay off
      controls: 0, // Hide YouTube controls
      modestbranding: 1, // Minimize YouTube branding
      loop: 1, // Loop the video
      playlist: videoId, // Required for loop to work
      mute: 1, // Muted by default
      rel: 0, // disables suggested videos at the end
    },
  };

  return (
    <div>
      <Container>
        <div className=" text-center py-10">
          <span className="text-white lg:text-[86px] md:text-[70px] text-[50px] font-light">
            {dict.title1}
          </span>{" "}
          <br />
          <span className="text-[#00CEE3] lg:text-[86px] md:text-[70px] text-[60px] font-light">
            {dict.title2}
          </span>{" "}
        </div>
        <div
          className={`md:py-20 py-10 overflow-hidden md:rounded-3xl rounded-xl relative h-[${isHeight}] w-full`}
        >
          {!isPlaying && videoId && (
            <div className="absolute z-10 w-full h-full flex items-center justify-center top-0 left-0">
              {/* Custom Thumbnail with Overlay */}

              <div className="absolute w-full h-full">
                <img
                  src={dict.img}
                  alt="Video Thumbnail"
                  className="absolute w-full h-[650px] object-cover lg:rounded-3xl rounded-xl "
                />
                {/* Overlay for better PlayIcon visibility */}
                <div className="absolute w-full h-full bg-black/40 rounded-3xl"></div>
              </div>

              <div
                className="relative z-20 lg:size-[100px] size-[100px] cursor-pointer"
                onClick={handlePlayPause}
              >
                <Image
                  src={dict.playIcon}
                  alt="playIcon"
                  fill
                  sizes={"100%"}
                  className="custom-img"
                />
              </div>
            </div>
          )}
          {videoId ? (
            <div className="relative w-full h-[470px]">
              <YouTube
                videoId={videoId}
                opts={opts}
                onReady={onReady}
                className="absolute top-0 left-0 w-full h-full"
                iframeClassName="w-full h-full rounded-3xl"
              />
            </div>
          ) : (
            <p className="text-center py-10 text-red-500 font-semibold">
              Invalid YouTube URL
            </p>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Video;
